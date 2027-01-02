import type { Request,Response } from "express";
import { VerifyPickUpOtpService } from "../services/Volunenter.VerifyPickUpOtp.service.js";
import { Pre_Check_For_Inputs } from "../Config.js";



const VerifyPickUpOtpController=async(req:Request,res:Response)=>{
   
    const pickupId=String(req.params.pickupId);
    const volunenteerId="ce6079d2-c2b7-415a-8479-b0bb3ca64363";
    const Otp=req.body;

     const IsValid=await Pre_Check_For_Inputs(pickupId,volunenteerId,Otp);

    const data= await VerifyPickUpOtpService(IsValid.pickupId,IsValid.volunenteerId,IsValid.otp);

    return res.status(200).json({
        success:true,
        message:"otp is verified successfully and donation pickedUp Successfully ",
        data
    });

}

export default VerifyPickUpOtpController;