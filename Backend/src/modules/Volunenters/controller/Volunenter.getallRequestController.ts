import type { Request,Response } from "express";
import AppError from "../../utils.js";
import GetAllRequstForPickupService from "../services/Volunenter.getallRequest.service.js";

const GetAllRequstForPickupControllers=async(req:Request,res:Response)=>{
   
    const userId=req.User?.id;

    if(!userId){
        throw new AppError("invalid user Id",401);
    }
    
    const data=await GetAllRequstForPickupService(userId);

    
    return res.status(200).json({
        success:true,
        message:"All Request Fetched Successfully !",
        data
    });
    
}

export default GetAllRequstForPickupControllers;