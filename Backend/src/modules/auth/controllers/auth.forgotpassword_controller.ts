import type {Request,Response} from "express";
import { ResetPasswordEmailObject } from "../auth.validate.js";
import AppError, { generateOtp } from "../../utils.js";
import ForgetService from "../services/auth.forgetPassword.service.js";



const ForgetController=async(req:Request,res:Response)=>{
  
    try{

    const emailBody=req.body;
    const result=ResetPasswordEmailObject.safeParse(emailBody);
    
    if(!result.success){
       return res.status(400).json({
            message:"inputs are invalid !"
        });
    }


    const otp:string=await generateOtp();
    
    if(!otp){
        res.status(204).json({
            message:"failed to generate otp , try again !"
        });
    }

    const email=result.data.email;
   
    const otpoperation=await ForgetService(email,otp);
    
    if(otpoperation){
        return res.status(200).json({
        message:"otp is send successfully !",
        messageId:otpoperation.messageid,
        otprecordid:otpoperation.otpid,
        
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

export default ForgetController;