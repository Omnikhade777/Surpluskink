import prisma from "../../../db.js";
import { UpdateDonationExpiryDeadLine } from "../Config.js";
import { updatedonationitemObject } from "../validate.donation.js";
import type {z} from "zod";

type updatedata=z.infer<typeof updatedonationitemObject>;

const UpdateDonationitemsService=async(data:updatedata,donationItemId:string)=>{

    const itemdata=Object.fromEntries(Object.entries(data).filter(([key,value])=> value!=undefined));
    
 const updateDonationItem=await prisma.$transaction(async(tx)=>{


    const updatedItem=await tx.donationItems.update({
        where:{
            id:donationItemId
        },
        data:{
            ...itemdata
        }
    });
    
    await UpdateDonationExpiryDeadLine(updatedItem.donationId,tx);

    
    return updatedItem;
  }); 
     
   return updateDonationItem;
}
export default UpdateDonationitemsService;