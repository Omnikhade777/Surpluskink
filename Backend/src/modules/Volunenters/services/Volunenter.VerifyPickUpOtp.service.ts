import prisma from "../../../db.js";
import type { pickupOtpObject } from "../Validate.Volunenters.js"
import type {z} from "zod";
import bcrypt from  "bcrypt";
import AppError from "../../utils.js";
import { DonationStatus, PickupStatus } from "../../../../generated/prisma/enums.js";

type otp=z.infer<typeof pickupOtpObject>

export const VerifyPickUpOtpService=async(pickupId:string,volunenteerId:string,otp:otp)=>{

 const pickedUp=await prisma.$transaction(async(tx)=>{
    
    const pickupdata= await tx.pickUps.findFirst({
        where:{
            id:pickupId,
            volunteerAssignedId:volunenteerId,
            status:PickupStatus.ASSIGNED
        }
    });

    if(!pickupdata?.pickUpOtpHash){
        throw new AppError("PickUp is expired, No matching record for this pickup ID",404);
    }

    const isverified=await bcrypt.compare(otp.PickupOtp,pickupdata.pickUpOtpHash);

    if(!isverified){

        throw new AppError("Invlid otp",400);
    }
    
    const now=new Date();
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
            pickUpOtpHash:null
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
                            donation:{
                                    update:{
                                             status:DonationStatus.PICK_UP,
                                             pickUpOtp:null
                                            }
                                    }
                            }
                    }
            }
    });
    

    return updatedPickup;

    
 });


 return pickedUp;

}
