import type { Request,Response } from "express";
import AppError from "../../utils.js";
import GetDeliveryOtpService from "../service/ngo.GetDeliveryOtp.service.js";


const GetDeliveryOtpController=async(req:Request,res:Response)=>{
 
    const userId=req.User?.id;
    const claimId=req.params.claimId;
    
    if(!userId || typeof userId === "string"){
        throw new AppError("invalid user , userId is missing",400);
    }
    
    if(!claimId || typeof claimId !== "string"){
        throw new AppError("invalid claimId, claimId is missing",400);
    }

    const myotp=await GetDeliveryOtpService(userId,claimId);

    return res.status(200).json({
        success:true,
        message:"your delivery OTP",
        myotp
    })

}

export default GetDeliveryOtpController;