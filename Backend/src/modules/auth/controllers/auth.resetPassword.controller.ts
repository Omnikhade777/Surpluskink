import type { NextFunction, Request,Response} from "express";
import { RestPasswordObject } from "../auth.validate.js";
import { ResetPassword } from "../services/auth.resetPassword.service.js";
import AppError from "../../utils.js";

const ResetPasswordController=async(req:Request,res:Response,next:NextFunction)=>{
    
    try{

    const body=req.body;
    const result=RestPasswordObject.safeParse(body);

    if(!result.success){
      return res.status(400).json({
        message:"invalid password"
      });
    }

    await ResetPassword(result.data);
    
    return res.status(200).json({
        message:"password reset successfully",
    });

}catch(error){
   next(error);
}


}

export default ResetPasswordController;