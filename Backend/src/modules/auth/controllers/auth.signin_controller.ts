import type { Request,Response } from "express";
import { SignInObject } from "../auth.validate.js";
import SigninService from "../services/auth.signin.service.js";
import AppError, { createtoken } from "../../utils.js";

const SigninController=async(req:Request,res:Response)=>{

try{
  
const body=req.body;
const result=SignInObject.safeParse(body);

if(!result.success){
    return res.status(400).json({
        message:"invalid inputs",
        error:result.error.issues
    });
}

const userBody=result.data;
const user=await SigninService(userBody);

const token:String=await createtoken({id:user.id});
res.status(200).json({
    message:"user login successfully !",
    "token":token,
});

}catch(error){
    if(error instanceof AppError){
        res.status(error.statuscode).json({
         message:error.message
        });
    }
    
    res.status(500).json({
        message:"internal server error"
    })
}
}

export default SigninController;