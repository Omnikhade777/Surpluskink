import prisma from "../../../db.js"
import { UpdateDonationExpiryDeadLine } from "../Config.js";

export const DeleteitemsService=async(itemId:string)=>{
   
const result=await prisma.$transaction(async(tx)=>{

   const ItemId=await tx.donationItems.delete({

    where:{
        id:itemId
    }

   });
    
   await UpdateDonationExpiryDeadLine(ItemId.donationId,tx);

   return ItemId;

});

   return result;
}


//Your current helper only updates the donation deadline when its status is DRAFT or AVAILABLE. If the donation is already reserved or has an active pickup/claim, you should define how item modifications and deletions are restricted. You don't want an NGO's existing claim to become inconsistent because a donor modified the donation items.