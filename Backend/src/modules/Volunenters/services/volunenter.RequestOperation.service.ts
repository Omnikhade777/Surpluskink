
import { PickupStatus, VolunteerOfferStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";


const RequestOperationsService=async(status:number,userid:string,requestId:string)=>{
    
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
      pickups:true
    }
  });

  if(!volunenterOfferdata){
    throw new AppError("Request record is missing or Volunteer offer not found",404)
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

        await tx.volunenterOffer.updateMany({
            where:{
               pickupId:volunteerdata.pickupId,
               status:VolunteerOfferStatus.PENDING
            },
            data:{
               status:VolunteerOfferStatus.DECLINED
              }
          });

        
   });
   

   return IsRequestOperationDone;

}

export default RequestOperationsService;