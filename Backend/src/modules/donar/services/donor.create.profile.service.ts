import prisma from "../../../db.js";
import type {z} from "zod";
import type { donorCreateObject } from "../Validate.donor.js";

type DonorInfo=z.infer<typeof donorCreateObject>;

const CreateProfileService=async(data:DonorInfo,userId:string)=>{

       const Donor=await prisma.donar.create({
            data:{
                ...data,
                description:data.description ?? null,
                preferredNoticeMinutes:data.preferredNoticeMinutes ?? null,
                averageDonationUnit:data.averageDonationUnit ?? null ,
                userId:userId
            }
        });

    return Donor;
}
export default CreateProfileService;