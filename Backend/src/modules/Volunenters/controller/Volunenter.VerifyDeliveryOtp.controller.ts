import AppError from "../../utils.js";
import { Pre_Check_For_Inputs } from "../Config.js";
import VerifyDeliveryOtpService from "../services/Voluenter.VerifyDeliveryOtp.service.js";
import { OtpObject } from "../Validate.Volunenters.js";
import type { Request,Response } from "express";

const VerifyDeliveryOtpController=async(req:Request,res:Response)=>{

        const pickupId=String(req.params.pickupId)
        const volunenteerId=String(req.User?.id);
        const otp=req.body;
        
        const IsValid=await Pre_Check_For_Inputs(pickupId,volunenteerId,otp);

        const data= await VerifyDeliveryOtpService(IsValid.pickupId,IsValid.volunenteerId,IsValid.otp);
    
        return res.status(200).json({
            success:true,
            message:"otp is verified successfully and donation pickedUp Successfully ",
            data
        });
    

}

export default VerifyDeliveryOtpController;