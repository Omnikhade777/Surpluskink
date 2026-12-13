import prisma from "../../../db.js";
import  { documentUpdate } from "../Validate.js";
import {z} from "zod";

type updatedocumentdata=z.infer<typeof documentUpdate>

const UpdateDocuementService=async(data:updatedocumentdata,documentid:string)=>{
     console.log(data);
     console.log(documentid)
    const updatedata=Object.fromEntries(Object.entries(data).filter((value)=>value[1]!=undefined));

    return await prisma.documents.update({
        where:{
            id:documentid.trim()
        },
        data:{
            ...updatedata
        }
    })
}
export default UpdateDocuementService;