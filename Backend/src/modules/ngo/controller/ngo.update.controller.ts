import type { Request,Response,NextFunction } from "express";
import { updatengoObject } from "../validate.ngo.js";
import AppError from "../../utils.js";
import UpdateDonationService from "../service/ngo.update.service.js";


const UpdateNgoProfile=async(req:Request,res:Response,next:NextFunction)=>{
    
    const body=req.body;
    const userId=req.User?.id;

try{

    const result=updatengoObject.safeParse(body);
     
    if(!result.success || typeof userId != "string"){
        throw new AppError("invalid inputs",400);
    }
    console.log(result.data)
    const IsdataUpdate=await UpdateDonationService(result.data,userId)
    
    return res.status(200).json({
        success:true,
        message:"data is updated successfully",
        data:IsdataUpdate
    });

}catch(error){
    next(error);
}

}

export default UpdateNgoProfile;