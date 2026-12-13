
import prisma from "../../../db.js";
import type { documentVerify } from "../Validate.js";
import {z} from "zod";

const DocumenFetchService=async(userid:string)=>{
    const documents=await prisma.documents.findMany({
        where:{
            userId:userid
        },
        include:{
            documentVerify:true
        }
    });

    return documents;
}
export default DocumenFetchService;




type setverificationdata=z.infer<typeof  documentVerify>

export const SetDocumenteVerificationService=async(data:setverificationdata,documentid:string)=>{
   console.log(documentid)
   console.log(data)

    const documents=await prisma.documentVerify.create({

        data:{
            ...data,
            documentId:documentid.trim()
        }
    });

    console.log(documents)

    return documents;
}

