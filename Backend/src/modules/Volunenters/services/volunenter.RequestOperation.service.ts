
import { PickupStatus, VolunteerOfferStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError, { CalcualateEstimatedSafeTotalTime, CalculateDeliveryRiskStatus, CalculateExpectedCompletionTime, EstimatedTimelines, findSlack, generateOtp } from "../../utils.js";
import bcrypt from "bcrypt"
//improvement and topic to learn (concurrency);

//Imagine Volunteer A and Volunteer B both click Accept at almost exactly the same time.
//You must ensure that only one volunteer gets assigned.
//Use a database transaction and a conditional update (updateMany with the condition that the pickup is still unassigned) to prevent double assignment.


const RequestOperationsService=async(status:number,userid:string,requestId:string,voluenteersReachingTime:string)=>{
    
  const volunenterdata=await prisma.volunenters.findUnique({
    where:{
          userId:userid
    }
  });

  if(!volunenterdata){
    throw new AppError("volunenter Record is missing",404);
  }

  const volunenterOfferdata=await prisma.volunenterOffer.findFirst({
    where:{
            id:requestId,
            volunteer_id:volunenterdata.id,
            status:VolunteerOfferStatus.PENDING
    },
    include:{
      pickups:{
         include:{
          claim:{
            include:{
              donation:true
            }
          },
         }
      },
    }
  });

   if(!volunenterOfferdata){
     throw new AppError("No volunenterOfferdata found",404)
   }

   if(volunenterOfferdata?.pickups.status !== PickupStatus.WAITING_FOR_VOLUNTEER){
     throw new AppError("volunteer is already assigned for this pickup",400);
   }
   
  const IsRequestOperationDone= await prisma.$transaction(async(tx)=>{
          
      if(status==0){
        
        const declined=await tx.volunenterOffer.updateMany({
          where:{
            id:requestId,
            volunteer_id:volunenterdata.id,
          },
          data:{
            status:VolunteerOfferStatus.DECLINED
          }
        });

        if(declined.count !==1){
          throw new AppError("Offer is no longer pending",409)
        }

        return {
          message:"offer declined successfully"
        }

      }

    
      const estimatedtime=CalculateExpectedCompletionTime({ 
                            pickupOtpVerification:EstimatedTimelines.pickupOtpVerification,
                            deliveryOtpVerification:EstimatedTimelines.deliveryOtpVerification,
                            volunenteerReachingTimeToDonor:Number(voluenteersReachingTime),
                            volunenteerReachingTimeToNgo:volunenterOfferdata.pickups.claim.estimatedTime ?? undefined,
                            extraforunexpectedDelay:EstimatedTimelines.extraforunexpectedDelay
                         });
      
      
       const slack=findSlack(volunenterOfferdata.pickups.claim.donation.safeDeliveryDeadline!,estimatedtime);
         
       const deliveryRiskStatus=CalculateDeliveryRiskStatus(slack,volunenterOfferdata.pickups.claim.donation.expiryDeadLine!);
            
       const isupdated=await prisma.donation.update({
                where:{
                    id:volunenterOfferdata.pickups.claim.donation.id
                },
                data:{
                    deliveryRiskStatus:deliveryRiskStatus
                }
              });
    
              
       if(!isupdated){
          throw new AppError("updation of riskstatus failed !",500);
       }


       if(slack<0){
         throw new AppError(`Deliverty is not possible for this ngo ! . because slack is ${slack} min `,409)
       }
       

       const volunteerdata=await tx.volunenterOffer.update({
         where:{
             id:requestId,
             status:VolunteerOfferStatus.PENDING
        },
        data:{
             status:VolunteerOfferStatus.ACCEPTED  // keep the status number
        }
       });


      
       const pickup= await tx.pickUps.updateMany({
                 where:{
                   id:volunteerdata.pickupId,
                   status:PickupStatus.WAITING_FOR_VOLUNTEER
              },

            data:{
                 status:PickupStatus.ASSIGNED,
                }

            });

        if(pickup.count==0){
            throw new AppError("pickup is already assigned",409)
        }
         
      const PickupHashOtp=await generateOtp();
   
      const hashotp=await bcrypt.hash(PickupHashOtp,10);

      
       await tx.pickUps.update({
          where:{
             id:volunteerdata.pickupId
          },
          data:{
            pickUpOtpHash:hashotp,
            claim:{
              update:{
                 donation:{
                  update:{
                    pickUpOtp:PickupHashOtp
                  }
                 }
              }
            }
          }
        });

    
        await tx.volunenterOffer.updateMany({
            where:{
               pickupId:volunteerdata.pickupId,
               status:VolunteerOfferStatus.PENDING
            },
            data:{
               status:VolunteerOfferStatus.DECLINED
              }
          });
       

          return {
            estimatedtime,
            safedeliveryDeadline:volunenterOfferdata.pickups.claim.donation.safeDeliveryDeadline,
            slack,
            deliveryRiskStatus,
            currentDate:new Date(Date.now())
          }
        
   });


   return IsRequestOperationDone;

}

export default RequestOperationsService;