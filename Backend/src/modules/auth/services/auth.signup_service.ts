import { UserRole } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";
import bcrypt from "bcrypt";
import { SignUpObjct } from "../auth.validate.js";
import type {z} from "zod";

type Signupdata = z.infer<typeof SignUpObjct>

const SignupService=async(data:Signupdata)=>{

    try{

    const Isexist=await prisma.user.findUnique({
        where:{
          email:data.email
        }
    });

    if(Isexist){
        
       throw new AppError("user is already exist",409)
    }
   
    const role=Object.values(UserRole).find((value)=> value === data.userRole);

    if(!role){
        throw new AppError("role is invalid",400);
    }
     
    const hashpassword= await bcrypt.hash(data.password,10);
 
    const user=await prisma.user.create({

        data:{
            name:data.name,
            dateofBirth:new Date(data.Dob),
            phoneNumber:data.phoneNumber,
            email:data.email,
            password:hashpassword,
            profilePhoto:data.profilePhoto ?? null,
            userRole:role
        }
    });

    return user;

    }catch (error) {

    console.error("Signup service error:", error);
    throw error;
}
}

export default SignupService;