import { DonationStatus, PickupStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError, { CalculateDeliveryRiskStatus, findSlack } from "../../utils.js";
import type { OtpObject } from "../Validate.Volunenters.js";
import type {z} from "zod";
import { FetchPickupData, VerifyOtp } from "../Config.js";

type deliveryotp=z.infer<typeof OtpObject>

const VerifyDeliveryOtpService=async(pickupid:string,volunenteerId:string,otp:deliveryotp)=>{
   
      const result=await prisma.$transaction(async(tx)=>{

        const pickupdata=await FetchPickupData(pickupid,volunenteerId,PickupStatus.PICKED_UP);
        
        if(!pickupdata || !pickupdata?.claim.donation.safeDeliveryDeadline){

        throw new AppError("Pickupdata is missing",404);

        }

       const currentTime=new Date(Date.now());
        
       const slack=findSlack(pickupdata?.claim.donation.safeDeliveryDeadline,currentTime);
       
       const deliveryRiskStatus=CalculateDeliveryRiskStatus(slack,pickupdata.claim.donation.expiryDeadLine!);
            
       const isupdated=await prisma.donation.update({
                where:{
                    id:pickupdata.claim.donation.id
                },
                data:{
                    deliveryRiskStatus:deliveryRiskStatus
                }
              });
    
              
       if(!isupdated){
          throw new AppError("updation of riskstatus failed !",500);
       }
       

        if(slack<0){
         throw new AppError(`Remaining time is not sufficient for delivery ! . because slack is ${slack} min `,409)
       }

        if(!pickupdata?.deliveryOtpHash){
            throw new AppError("pickup is expired , No matching record for this pickupd Id",404);
        }
        
        const IsOptVerified=await VerifyOtp(otp.Otp,pickupdata.deliveryOtpHash);

        const now=new Date();

        if(!IsOptVerified){
            throw new AppError("invalid otp",400);
        }

        const PickupOperation=await tx.pickUps.updateMany({
              where:{
                id:pickupdata.id,
                status:PickupStatus.PICKED_UP,
                volunteerAssignedId:pickupdata.volunteerAssignedId
              },
              data:{
                   status:PickupStatus.DELIVERED,
                   deliveredAt:now,
                   deliveryVerifiedAt:now,
                   deliveryOtpHash:null
              }
        });

        if(PickupOperation.count==0){
            throw new AppError("Failed to update pickup status to Delivered",409)
        }

        await tx.pickUps.update({
            where:{
                id:pickupdata.id
            },
            data:{
                claim:{
                    update:{
                         deliveryOtp:null,
                         donation:{
                            update:{
                                status:DonationStatus.DELIVERED
                            }
                         }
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

      return {

            slack,
            currentDate:new Date(Date.now()),
            deliveryRiskStatus
          }
    });

    return result;
    
}

export default VerifyDeliveryOtpService;