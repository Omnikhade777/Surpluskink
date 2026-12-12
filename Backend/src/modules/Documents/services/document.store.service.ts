import prisma from "../../../db.js";
import type { documentObject } from "../Validate.js";
import {z} from "zod";

type documentdata=z.infer<typeof documentObject>

const DocumentStoreService=async(data:documentdata,userid:string)=>{
    const docdata=await prisma.documents.create({
        data:{
            ...data,
            userId:userid
        }
    });

    return docdata;
}

export default DocumentStoreService;