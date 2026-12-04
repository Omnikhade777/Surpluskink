import z from "zod";
import { UserRole } from "../../../generated/prisma/enums.js";
 
 export const SignUpObjct=z.object({

   email:z.string().email(),
   name:z.string().min(2),
   Dob:z.string(),
   password:z.string().min(6),
   profilePhoto:z.string().nullish(),
   phoneNumber:z.string().min(10).max(10),
   userRole: z.nativeEnum(UserRole),
});


export const SignInObject=SignUpObjct.pick({
email:true,
password:true,
userRole:true
})

export const ResetPasswordEmailObject=SignUpObjct.pick({
  email:true,
});

export const ResetOtpObject=z.object({
  otp:z.string().min(6).max(6),
  otprecordId:z.string()
});


export const RestPasswordObject=z.object({
  password:z.string().min(6),
  otprecordId:z.string()
});

