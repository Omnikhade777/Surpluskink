import { DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js"
import AppError from "../../utils.js";

export const PublishDonationService=async(donationId:string)=>{
       
     const IsvalidToPublish=await prisma.donation.findUnique({
        where:{
            id:donationId
        },
    });
    
    const now = new Date();

    if(!IsvalidToPublish){
        throw new AppError("Donation not found",404);
    }

    if(IsvalidToPublish.status!==DonationStatus.DRAFT){
        throw new AppError("Donation is not draft",409)
    }

    if(IsvalidToPublish.expiryDeadLine <= now){
        throw new AppError("Donation is expired ",409)
    }
    
    if(IsvalidToPublish.availableTill < now){
        throw new AppError("Pickup window is ended", 422)
    }
       
    const donationdata=await prisma.donation.update({

        where:{
            id:donationId
        },
        data:{
            publishedAt: new Date(),
            status:DonationStatus.AVAILABLE
        }
      });
      

 return donationdata;

}