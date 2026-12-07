import prisma from "../../../db.js";
import AppError from "../../utils.js";
import { updatedonationObject } from "../validate.donation.js";
import type {z} from "zod";

type donationdata=z.infer<typeof updatedonationObject>
const UpdateDonationService=async(data:donationdata)=>{

    if(!Donor){
        throw new AppError("Internal server Error",500);
    }

    const donorupdate=await prisma.donation.update({
         where:{
            donarId:Donor.id
         },
         data:{

         }
    });

}

export default UpdateDonationService;