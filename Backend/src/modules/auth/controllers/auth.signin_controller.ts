import type { NextFunction, Request,Response } from "express";
import { SignInObject } from "../auth.validate.js";
import SigninService from "../services/auth.signin.service.js";
import AppError, { createtoken } from "../../utils.js";

const SigninController=async(req:Request,res:Response,next:NextFunction)=>{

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

const token:string=createtoken({id:user.id,role:user.userRole});

res.cookie("token",token,{
  httpOnly: true,
  sameSite:"none",
  secure:false,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  domain:".localhost"
});

res.status(200).json({
    message:"user login successfully !",
});

}catch(error){
  next(error);
}
}

export default SigninController;