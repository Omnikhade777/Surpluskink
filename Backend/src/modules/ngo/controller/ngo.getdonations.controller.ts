import type { Request,Response,NextFunction } from "express";
import GetNearDonationsService from "../service/ngo.getdonations.service.js";
import AppError from "../../utils.js";
import { success } from "zod";

const GetNearDonations=async(req:Request,res:Response,next:NextFunction)=>{
    
    const userid=req.User?.id;
    if(!userid){
        throw new AppError("invlid user",400);
    }
    const donationdata=await GetNearDonationsService(userid);
    
    return res.status(200).json({
        success:true,
        message:"donation data fetched successfully",
        data:donationdata
    })
}

export default GetNearDonations;