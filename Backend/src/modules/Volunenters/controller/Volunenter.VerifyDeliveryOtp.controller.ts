import AppError from "../../utils.js";
import { Pre_Check_For_Inputs } from "../Config.js";
import VerifyDeliveryOtpService from "../services/Voluenter.VerifyDeliveryOtp.service.js";
import type { Request,Response } from "express";

const VerifyDeliveryOtpController=async(req:Request,res:Response)=>{

        const pickupId=String(req.params.pickupId)
        const volunenteerId="ce6079d2-c2b7-415a-8479-b0bb3ca64363";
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