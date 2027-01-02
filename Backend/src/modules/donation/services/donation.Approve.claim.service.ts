import { AvaibilityStatus, ClaimeStatus, DeliveryRiskStatus, DonationStatus, PickupStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError, { CalculateDeliveryRiskStatus, CalculateExpectedCompletionTime, DateAndTime, EstimatedTimelines, findSlack, NearbyVolunenteersReachingTime} from "../../utils.js";
import type { ResponseForNgo } from "../validate.donation.js";
import type {z} from "zod"

type responsedata=z.infer<typeof ResponseForNgo>

const ApproveClaimService=async(ngoid:string,donationId:string,claimId:string,estimatedTimeToReachNgo:number,response:responsedata)=>{
      
    const donationdata=await prisma.donation.findUnique({
        where:{
            id:donationId
        }
    });

    if(!donationdata){
        throw new AppError("Donation Record is missing",400);
    }

    if(donationdata.status!=DonationStatus.AVAILABLE){
        throw new AppError("This donation is already reserved",400);
    }
    
    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            id:ngoid
        }
    });

    if(!ngodata){
        throw new AppError("Ngo record is missing",400);
    }

    if(ngodata.status!==AvaibilityStatus.ACTIVE){
        throw new AppError("Ngo is not Active",400)
    }

        const claimdata=await prisma.claim.findUnique({
            where:{
                id:claimId
            }
        });

       if(!claimId){
         throw new AppError("claim is invalid",400);
       }

       if(claimdata?.status!=ClaimeStatus.PENDING){
          throw new AppError("claim is already in proccess !",400)
       }

      
       const VolunenteersReachingTime=await NearbyVolunenteersReachingTime(donationdata);

           

           const estimatedtime=CalculateExpectedCompletionTime({ 
                       pickupOtpVerification:EstimatedTimelines.pickupOtpVerification,
                       deliveryOtpVerification:EstimatedTimelines.deliveryOtpVerification,
                       voluenteersAssignmentTime:EstimatedTimelines.voluenteersAssignmentTime,
                       volunenteerReachingTimeToDonor:VolunenteersReachingTime,
                       volunenteerReachingTimeToNgo:estimatedTimeToReachNgo,
                       extraforunexpectedDelay:EstimatedTimelines.extraforunexpectedDelay
                    });

         
         if(!donationdata.safeDeliveryDeadline){
            throw new AppError("Donation data is missing",404);
         }

        const slack=findSlack(donationdata.safeDeliveryDeadline,estimatedtime);
             
        const deliveryRiskStatus=CalculateDeliveryRiskStatus(slack,donationdata.expiryDeadLine!);
        
        const isupdated=await prisma.donation.update({
            where:{
                id:donationdata.id
            },
            data:{
                deliveryRiskStatus:deliveryRiskStatus
            }
          });

          if(!isupdated){
             throw new AppError("updation of riskstatus failed !",500)
          }
          
          if(slack<0){
             throw new AppError(`Deliverty is not possible for this ngo ! . because slack is ${slack} min `,409)
          }

       

        const approveclaimoperation=await prisma.$transaction(async(tx)=>{

            const approveclaim=await tx.claim.update({
                where:{
                    id:claimId,
                    ngoId_donationId:{
                        ngoId:ngodata.id,
                        donationId:donationdata.id
                    }
                },
                data:{
                       status:ClaimeStatus.APPROVED,
                       approvalExpiresAt:response.approvalExpiresAt,
                       approvedAt:new Date(),
                       responseMessage:response.responseMessage ?? "Please collect the donation within the assigned time.",
                       respondedAt : new Date(),
                       donation:{
                        update:{
                            droppingAdd:ngodata.address
                        }
                       }
                     },
                     
             }); 

           
           await tx.pickUps.create({
              data:{
                claimId:claimId,
                status:PickupStatus.WAITING_FOR_VOLUNTEER
              }
             });
            
      
            
         const IsDonationUpdated=await tx.donation.updateMany({
                    where:{
                        id:approveclaim.donationId,
                        status:DonationStatus.AVAILABLE
                    },

                    data:{
                        status:DonationStatus.RESERVED
                     }
                });

                
            if(IsDonationUpdated.count==0){
               throw new AppError("Donation is already reserved !",409)
            }

         const SafeDeliveryDeadline=DateAndTime(donationdata.safeDeliveryDeadline)
          
         const EstimatedTime=DateAndTime(estimatedtime);
             
         return{    
                    EstimatedTime,
                    slack,
                    donationId:approveclaim.donationId,
                    ngoid:approveclaim.ngoId,
                    claimId:approveclaim.id,
                    safeDeliveryDeadline:SafeDeliveryDeadline,
                    deliveryRiskStatus
                }
    });


       
    return approveclaimoperation;
      
}


export default ApproveClaimService;