import { DonationStatus, type Prisma } from "../../../generated/prisma/client.js";
import AppError from "../utils.js";

export async function UpdateDonationExpiryDeadLine(donationId:string,tx:Prisma.TransactionClient){


      const earliestItem=await tx.donationItems.findFirst({
              
            where:{
                donationId:donationId,
            },
            orderBy:{
                expiresAt:"asc"
            },
            select:{
                expiresAt:true
            }
        });

        
        const result=await tx.donation.updateMany({
            where:{
                id:donationId,
                status:{
                    in: [
                    DonationStatus.DRAFT,
                    DonationStatus.AVAILABLE
                ]
                }
            },
            data:{
               expiryDeadLine:earliestItem?.expiresAt ?? null
            }
        });


        if(result.count===0){
            throw new AppError("Failed to update the donation expirydeadline",404)
        }
    

}



