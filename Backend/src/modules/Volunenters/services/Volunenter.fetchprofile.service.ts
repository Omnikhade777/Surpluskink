import prisma from "../../../db.js";
import AppError from "../../utils.js";

const FetchProfileInfoService=async(userid:string)=>{
 
  const data=await prisma.volunenters.findUnique({
        where:{
            userId:userid
        }
    });

    if(!data){
        throw new AppError("Profile record is missing ,create the Record",400);
    }

    return data;
}

export default FetchProfileInfoService;