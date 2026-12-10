import prisma from "../../../db.js";
import { ngoObject } from "../validate.ngo.js";
import type {z} from "zod";


type ngodata=z.infer<typeof ngoObject>;

const CreateNgoService=async(data:ngodata,userid:string)=>{
         
    const NgoRecord=await prisma.ngoOrganizations.create({
        data:{
            ...data,
            userId:userid,
        }
    });

    return NgoRecord;
}

export default CreateNgoService;