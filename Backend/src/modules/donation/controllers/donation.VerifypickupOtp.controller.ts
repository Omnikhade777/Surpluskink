
import type { Request,Response } from "express"
import AppError from "../../utils.js";
import GetPickUpOtpService from "../services/donation.VerifyPickUpOtp.service.js";


const GetPickUpOtpController=async(req:Request,res:Response)=>{
   
    const donationId=req.params.donationId;

    if(!donationId || typeof donationId !== "string"){
        throw new AppError("invalid donationId,donationId is missing",400);
    }

    const otp=await GetPickUpOtpService(donationId);

    return res.status(200).json({
        success:true,
        message:"Here is your otp",
        otp
    });
    
}

export default GetPickUpOtpController;