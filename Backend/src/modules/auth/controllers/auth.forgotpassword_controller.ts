import type {Request,Response} from "express";
import { ResetPasswordEmailObject } from "../auth.validate.js";
import { generateOtp } from "../../utils.js";
import sendotp from "../services/auth.forgetPassword.service.js";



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
    const isotpsend = await sendotp(email,otp);

    }catch(error){
       res.status(500).json({
        message:"internal server error"
       });
    }

}

export default ForgetController;