import prisma from "../../../db.js";
import  { donorUpdateObject } from "../Validate.donor.js";
import {z} from "zod";

type updatedata=z.infer<typeof donorUpdateObject>
const UpdateDonorService=async(data:updatedata,donorid:any)=>{
       
    const updatedonordata=Object.fromEntries(
        Object.entries(data).filter(([key,value])=>value!==undefined));

 // understand the point and revised and learn some points of it 


    const updatedonor=await prisma.donar.update({
        where:{
            id:donorid,
        },
        data:updatedonordata
    });
 
    return updatedonor;

}

export default UpdateDonorService;