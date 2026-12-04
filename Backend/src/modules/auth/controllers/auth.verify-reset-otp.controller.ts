import type {Request,Response} from "express";
import { ResetOtpObject } from "../auth.validate.js";
import VerifyOtpService from "../services/auth.verify-reset-otp.service.js";
import AppError from "../../utils.js";

const VerifyOtpController=async(req:Request,res:Response)=>{

try{

    const body=req.body;
    const result=ResetOtpObject.safeParse(body);

    if(!result.success){
        return res.status(400).json({
            message:"invalid should be of 6 character"
        });
    }

    const otpdata= await VerifyOtpService(result.data);
    if(otpdata){
        return res.status(200).json({
            message:"otp verified successfully",
            otpid:result.data.otprecordId
        })
    }

}catch(error){
    if(error instanceof AppError){
        return res.status(error.statuscode).json({
            message:error.message
        })
    }

    return res.status(500).json({
        message:"internal server error"
    });
}
}

export default VerifyOtpController;