import type {z} from "zod";
import { RestPasswordObject } from "../auth.validate.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";
import bcrypt from "bcrypt"

type resetpassworddata=z.infer<typeof RestPasswordObject>

export const ResetPassword=async(data:resetpassworddata):Promise<boolean>=>{

    try{
    const otpRecord=await prisma.otp.findUnique({
        where:{
            id:data.otprecordId
        }
    });
    
    if(!otpRecord){
        throw new AppError("OTP record not found",400);
    }
    
    const hashpassword=await bcrypt.hash(data.password,10);

    await prisma.$transaction([
         prisma.user.update({
              where:{
                    id:otpRecord.userId,
                    },
             data:{
                   password:hashpassword
                }
        }),
       
        prisma.otp.delete({
            where:{
                id:data.otprecordId
            }
        })

    ]);

    return true;

    }catch(error){
        throw new AppError("failed to reset password",500);
    }

}