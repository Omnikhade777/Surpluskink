import prisma from "../../../db.js";
import type {z} from "zod";
import AppError, { generateOtp } from "../../utils.js";
import { DonationStatus, PickupStatus } from "../../../../generated/prisma/enums.js";
import type { OtpObject } from "../Validate.Volunenters.js";
import { FetchPickupData, Hash_otp, VerifyOtp } from "../Config.js";

type otp=z.infer<typeof OtpObject>

export const VerifyPickUpOtpService=async(pickupId:string,volunenteerId:string,otp:otp)=>{

 const pickedUp=await prisma.$transaction(async(tx)=>{
    
    const pickupdata=await FetchPickupData(pickupId,volunenteerId,PickupStatus.ASSIGNED);

    if(!pickupdata?.deliveryOtpHash){
        throw new AppError("PickUp is expired, No matching record for this pickup ID",404);
    }
    
    const isverified=await VerifyOtp(otp.Otp,pickupdata.deliveryOtpHash);

    if(!isverified){

        throw new AppError("Invalid otp",400);
    }

    const now=new Date();
    const deliveryOtp=await generateOtp();

    const deliveryOtpHash=await Hash_otp(otp.Otp);

    const data=await tx.pickUps.updateMany({
        where:{
              id:pickupdata.id,
              volunteerAssignedId:pickupdata.volunteerAssignedId,
              status:PickupStatus.ASSIGNED
        },
        data:{
            status:PickupStatus.PICKED_UP,
            pickUpAt:now,
            pickUpVerifiedAt:now,
            pickUpOtpHash:null,
            deliveryOtpHash:deliveryOtpHash  
        }
    });
    
    if(data.count===0){
        throw new AppError("failed to update pickup status to PICKED_UP",409)
    }
     

    const updatedPickup=await tx.pickUps.update({
      where:{
            id:pickupdata.id,
             },

       data:{
              claim:{
                
                      update:{ 
                            deliveryOtp:deliveryOtp,
                            donation:{
                                    update:{
                                             status:DonationStatus.PICK_UP,
                                             pickUpOtp:null
                                            }
                                    },
                            
                            }
                    }
            
                
            },
            select:{
                claim:{
                    select:{
                        donation:{
                            select:{
                                status:true
                            }
                        }
                    }
                }
            }
    });
    
   return updatedPickup.claim.donation.status;
    
 });


 return pickedUp;

}
