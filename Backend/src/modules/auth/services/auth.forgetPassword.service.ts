import nodemailer from "nodemailer";
import "dotenv/config"
import AppError from "../../utils.js";
import prisma from "../../../db.js";
import bcrypt from "bcrypt"
const ForgetService=async(email:string,otp:string):Promise<string>=>{
   
    try{
     
    const IsusersEmailExist=await prisma.user.findUnique({
        where:{
            email:email
        }
    });

    if(!IsusersEmailExist){
        throw new AppError("If an account exists with this email, you will receive a password reset OTP",200)
    }

    const transport=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASSWORD
        }
    });

    const isotpSend=await transport.sendMail({
        from:process.env.EMAIL_USER,
        to:email,
        subject: "SurplusLink - Password Reset OTP",
        html: `
        <div style="font-family: Arial; padding: 20px;">
            <h2>SurplusLink</h2>
            <h3>Password Reset Request</h3>

            <p>Your OTP for resetting your password is:</p>

            <h1 style="letter-spacing: 5px; color: #2563eb;">
                ${otp}
            </h1>

            <p>This OTP will expire in 5 minutes.</p>

            <p>If you didn't request this, please ignore this email.</p>
        </div>
    `
    });

    if(!isotpSend){
        throw new AppError("failed to send the otp",502);
    }
    
    const HashOtp=await bcrypt.hash(otp,10);

    const OtpStored=await prisma.otp.create({
        data:{
        hashotps:HashOtp,
        expiredAT:new Date(Date.now()+5*60*1000),
        userId:IsusersEmailExist.id
        }
    });


    return isotpSend.messageId;

}catch(error){
    throw error
}
 
}


export default ForgetService;