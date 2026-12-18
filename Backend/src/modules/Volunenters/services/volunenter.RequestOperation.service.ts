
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

  const volunenterOfferdata=await prisma.volunenterOffer.findUnique({
    where:{
            id:requestId
    },
    include:{
      pickups:true
    }
  });

   if(volunenterOfferdata?.pickups.status !== PickupStatus.WAITING_FOR_VOLUNTEER){
     throw new AppError("volunteer is already assigned for this pickup",400);
   }
   
   const IsRequestOperationDone= await prisma.$transaction(async(tx)=>{
          
       const volunteerdata=await tx.volunenterOffer.update({
        where:{
             id:requestId,
             status:VolunteerOfferStatus.PENDING
        },
        data:{
             status:status ? VolunteerOfferStatus.ACCEPTED : VolunteerOfferStatus.DECLINED // keep the status number
        }
       });
      

       await tx.pickUps.update({

        where:{
            id:volunteerdata.pickupId,
            status:PickupStatus.WAITING_FOR_VOLUNTEER
         },

         data:{
              status:PickupStatus.ASSIGNED,
               }

        })

        await tx.volunenterOffer.updateMany({
          where:{
            status:VolunteerOfferStatus.PENDING
          },
          data:{
            status:VolunteerOfferStatus.DECLINED
          }
        })

   })

   return IsRequestOperationDone;

}

export default RequestOperationsService;