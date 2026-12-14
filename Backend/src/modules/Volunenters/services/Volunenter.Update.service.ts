import prisma from "../../../db.js";
import AppError from "../../utils.js";
import type { UpdateVolunenterObject } from "../Validate.Volunenters.js";
import type{z} from "zod";

type updatevolunenterdata=z.infer<typeof UpdateVolunenterObject>

const UpdateVolunenterService=async(data:updatevolunenterdata,userid:string)=>{
     const isexist=await prisma.volunenters.findUnique({
        where:{
            userId:userid
        }
     });

     if(!isexist){
         throw new AppError("Volunenter Profile does not exist",400);
     }
     
    const validdata=Object.fromEntries(Object.entries(data).filter((el)=>el[1]!=undefined));
    console.log(validdata)
    const updatebody=await prisma.volunenters.update({
        where:{
            userId:userid
        },
        data:{
            ...validdata
        }
    });

    if(!updatebody){
        throw new AppError("No Volunenter Record exist",400)
    }
    console.log(updatebody)
    return updatebody;
}

export default UpdateVolunenterService;