import type { Request, Response } from "express";
import { SignUpObjct } from "../auth.validate.js";
import SignupService from "../services/auth.signup_service.js";
import AppError, { createtoken } from "../../utils.js";



const SignUpuser=async(req:Request,res:Response)=>{
 
    try{
        const body=req.body;
        const result=SignUpObjct.safeParse(body);
        if(!result.success){

           return res.status(400).json({
                message:"invalid inputs",
                error:result.error.issues
            });

        }
        
        const userBody=result.data;
        const user=await SignupService(userBody);


        const token:String=await createtoken({id:user.id});

        res.status(201).json({
            message:"user is created successfully!",
            "token":token,
        });

    }catch(error){

      if(error instanceof AppError){
        return res.status(error.statuscode).json({
              message:error.message
        });
      }

      return res.status(500).json({
            message: "Internal server error"
        });
    }

}

export default SignUpuser;


//signup is not accepting the null photolink 
//spellings are wrong of roles