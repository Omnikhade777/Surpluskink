import type { UserRole } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import  { donorUpdateObject } from "../Validate.donor.js";
import {z} from "zod";

type updatedata=z.infer<typeof donorUpdateObject>

interface ReqUserObjectBody{
    id:string,
    userRole:UserRole
}
const UpdateDonorService=async(data:updatedata,donor:ReqUserObjectBody)=>{
       
    const updatedonordata=Object.fromEntries(
        Object.entries(data).filter(([key,value])=>value!==undefined));

 // understand the point and revised and learn some points of it 
    
    const updatedonor=await prisma.donar.update({
        where:{
            userId:donor.id,
        },
        data:updatedonordata
    });
 
    return updatedonor;

}

export default UpdateDonorService;