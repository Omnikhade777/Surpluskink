import type {NextFunction, Request,Response} from "express";
import { ResetOtpObject } from "../auth.validate.js";
import VerifyOtpService from "../services/auth.verify-reset-otp.service.js";

const VerifyOtpController=async(req:Request,res:Response,next:NextFunction)=>{

try{

    const body=req.body;
    const result=ResetOtpObject.safeParse(body);

    if(!result.success){
        return res.status(400).json({
            message:"otp should be of 6 character"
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
 next(error)
}
}

export default VerifyOtpController;