import prisma from "../../../db.js";
import  { documentUpdate } from "../Validate.js";
import {z} from "zod";

type updatedocumentdata=z.infer<typeof documentUpdate>

const UpdateDocuementService=async(data:updatedocumentdata,documentid:string)=>{

    const updatedata=Object.fromEntries(Object.entries(data).filter((value)=>value[1]!=undefined));

    return await prisma.documents.update({
        where:{
            id:documentid
        },
        data:{
            ...updatedata
        }
    })
}
export default UpdateDocuementService;