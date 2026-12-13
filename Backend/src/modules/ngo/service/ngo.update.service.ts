import type {z} from "zod";
import {updatengoObject} from "../validate.ngo.js"
import prisma from "../../../db.js";

type NgoUpdateData=z.infer<typeof updatengoObject>

const UpdateDonationService=async(data:NgoUpdateData,userId:string)=>{
 console.log(data)
 const validfields=Object.fromEntries(Object.entries(data).filter(([key,value])=>value!=undefined));
 console.log(validfields)
    const updatedata= await prisma.ngoOrganizations.update({
        where:{
            userId:userId
        },
        data:{
             ...validfields
        }
    });
  
    return updatedata;
}

export default UpdateDonationService;