import prisma from "../../../db.js";
import { ResetOtpObject } from "../auth.validate.js";
import type {z} from  "zod";
import bcrypt from "bcrypt"
import AppError from "../../utils.js";

type ResetpasswordData=z.infer<typeof ResetOtpObject>;

const VerifyOtpService=async(data:ResetpasswordData)=>{

    const otprecord=await prisma.otp.findUnique({
        where:{
            id:data.otprecordId
        }
    });
     
    if(!otprecord){
        throw new AppError("Invalid or expired OTP request.",404);
    }

    if(otprecord?.expiredAT < new Date()){
       throw new AppError("otp has expired",404)
    }

    const isotpValid=await bcrypt.compare(data.otp,otprecord?.hashotps);

    if(!isotpValid){
        throw new AppError("otp is invalid",400)
    }

    await prisma.otp.update({
        where:{
            id:data.otprecordId
        },
        data:{
            verifiedAt:new Date()
        }
    })

  return true;
}

export default VerifyOtpService;