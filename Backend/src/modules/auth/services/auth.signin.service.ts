import type {z} from "zod";
import { SignInObject } from "../auth.validate.js";
import prisma from "../../../db.js";
import bcrypt from "bcrypt";
import AppError from "../../utils.js";

type singindata=z.infer<typeof SignInObject>

const SigninService=async(data:singindata)=>{

    try{
     const user=await prisma.user.findUnique({
        where:{
            email:data.email,
            userRole:data.userRole
        }
     });

    if(!user){
      throw new AppError("user not found",404);
    }

    const isMatch= await bcrypt.compare(data.password,user.password);

    if(!isMatch){
        throw new AppError("password is incorrect",400);
    }
    
    return user;

   }catch(error){
     console.log("signin service error",error)
     throw error;
   }
}

export default SigninService;