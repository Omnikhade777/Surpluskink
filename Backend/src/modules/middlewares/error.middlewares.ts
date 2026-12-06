import type { Request,Response,NextFunction } from "express";
import AppError from "../utils.js";

const ErrorMiddleware=(err:unknown,req:Request,res:Response,next:NextFunction)=>{
   
 if(err instanceof AppError){
    return res.status(err.statuscode).json({
            success:false,
            message:err.message
    });
 }

 return res.status(500).json({
    success: false,
    message: "Internal server error"
 });

}

export default ErrorMiddleware; 
