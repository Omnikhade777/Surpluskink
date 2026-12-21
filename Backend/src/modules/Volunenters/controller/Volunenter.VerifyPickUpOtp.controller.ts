import type { Request,Response } from "express";
import AppError from "../../utils.js";
import { VerifyPickUpOtpService } from "../services/Volunenter.VerifyPickUpOtp.service.js";


const VerifyPickUpOtpController=async(req:Request,res:Response)=>{
   
    const pickupId=req.params.pickupId;

    if(!pickupId || typeof pickupId !== "string"){
        
        throw new AppError("pickUp Id is missing",400);

    }

    const isverified=await VerifyPickUpOtpService(pickupId)

}

export default VerifyPickUpOtpController;