
import prisma from "../../../db.js";
import AppError from "../../utils.js";
import { UpdateDonationExpiryDeadLine } from "../Config.js";
import { donationItems } from "../validate.donation.js";
import type { z } from "zod";

type itemsdata=z.infer<typeof donationItems>;

const CreateItemService=async(data:itemsdata)=>{
     
    const ItemCreation=await prisma.$transaction(async(tx)=>{
        
        
        const donationItems=await tx.donationItems.create({
            data:{
                ...data,
                description:data.description ??  null,
                imageUrl:data.imageUrl ??  null,
                donationId:data.donationId
            },
            
        });

        if(!donationItems){
            throw new AppError("Failed to create the donation Itme",400);
        }

       await UpdateDonationExpiryDeadLine(donationItems.donationId,tx);
       


        return donationItems;

    });

    return ItemCreation;
}
export default CreateItemService;