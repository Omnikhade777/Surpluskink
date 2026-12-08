import prisma from "../../../db.js";
import AppError from "../../utils.js";
import { updatedonationObject } from "../validate.donation.js";
import type {z} from "zod";

type donationdata=z.infer<typeof updatedonationObject>
const UpdateDonationService=async(data:donationdata,donationdId:string)=>{
    
    const validdata=Object.fromEntries(Object.entries(data).filter(([key,values])=>values !== undefined));
       
    if(Object.keys(validdata).length===0){
        throw new AppError("invalid request",400);
    }
    
    const updatedDonation=await prisma.donation.update({
         where:{
             id:donationdId
         },
         data:{
               ...validdata 
         }
    });

    return updatedDonation;
}

export default UpdateDonationService;