import prisma from "../../../db.js";
import AppError from "../../utils.js";
import { donationObject } from "../validate.donation.js";
import type {z} from "zod"

type donation=z.infer<typeof donationObject>;

const CreateDonationService=async(donationdata:donation,userid:string)=>{

    const Donar=await prisma.donar.findUnique({
        where:{
            userId:userid
        }
    });
     
    if(!Donar){
        throw new AppError("no donar associated with donation",400);
    }
    
    const Donation=await prisma.donation.create({
        data:{
            ...donationdata,
            description:donationdata.description ?? null,
            donarId:Donar.id,
            publishedAt:donationdata.publishedAt ?? null
        }
    });
   
    return Donation;
}
export default CreateDonationService;