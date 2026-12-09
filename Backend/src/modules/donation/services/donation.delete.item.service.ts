import prisma from "../../../db.js"

export const DeleteitemsService=async(itemId:string)=>{
   
    
   const ItemId=await prisma.donationItems.delete({

    where:{
        id:itemId
    }

   });

   return ItemId;
}