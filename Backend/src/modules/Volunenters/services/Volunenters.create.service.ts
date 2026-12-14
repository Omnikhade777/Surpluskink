import {z} from "zod";
import type { VolunentersObject } from "../Validate.Volunenters.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";

type Volunentersdata=z.infer<typeof VolunentersObject>
const VolunentersService=async(data:Volunentersdata,userid:string)=>{
     const createdata=await prisma.volunenters.create({
        data:{
            ...data,
            emergencyContact:data.emergencyContact ?? null,
            emergencyContactName:data.emergencyContactName ?? null,
            userId:userid
        }
     });

     return createdata;
}

export default VolunentersService;


