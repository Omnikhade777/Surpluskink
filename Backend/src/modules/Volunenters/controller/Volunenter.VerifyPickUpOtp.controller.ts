import type { Request,Response } from "express";
import AppError from "../../utils.js";
import { VerifyPickUpOtpService } from "../services/Volunenter.VerifyPickUpOtp.service.js";
import { pickupOtpObject } from "../Validate.Volunenters.js";


const VerifyPickUpOtpController=async(req:Request,res:Response)=>{
   
    const pickupId=req.params.pickupId;
    const volunenteerId=req.User?.id;
    const result=pickupOtpObject.safeParse(req.body);

    if(!result.success){
      
        throw new AppError("otp must be of 6 digits",400);
    }
    const otp=result.data;

    if(!pickupId || typeof pickupId !== "string"){
        
        throw new AppError("pickUp Id is missing",400);

    }
    
    if(!volunenteerId || typeof volunenteerId !== "string"){

        throw new AppError("invalid user, Failed to extract the userId from token",400);
    }

    const data= await VerifyPickUpOtpService(pickupId,volunenteerId,otp);

    return res.status(200).json({
        success:true,
        message:"otp is verified successfully and donation pickedUp Successfully ",
        data
    });

}

export default VerifyPickUpOtpController;