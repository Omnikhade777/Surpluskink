import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import { UpdateVolunenterObject } from "../Validate.Volunenters.js";
import UpdateVolunenterService from "../services/Volunenter.Update.service.js";

const UpdateProfileVolunenter=async(req:Request,res:Response,next:NextFunction)=>{

    try{

    const body=req.body;
    const userId=req.User?.id;
    const result=UpdateVolunenterObject.safeParse(body);
  
    if(!userId){
        throw new AppError("invalid token or userId is missing from token",400);
    }

    if(!result.success){
        throw new AppError("invalid inputs ,please enter the valid inputs",400);
    }

    const updatedata=await UpdateVolunenterService(result.data,userId)
     
    return res.status(200).json({
        success:true,
        message:"data is updated Successfully !",
        data:updatedata
    });

 }catch(error){
    //    console.log(error)
        next(error)
    }
}

export default UpdateProfileVolunenter;