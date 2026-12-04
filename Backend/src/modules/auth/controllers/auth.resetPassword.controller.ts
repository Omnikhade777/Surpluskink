import type { Request,Response} from "express";
import { RestPasswordObject } from "../auth.validate.js";
import { ResetPassword } from "../services/auth.resetPassword.service.js";
import AppError from "../../utils.js";

const ResetPasswordController=async(req:Request,res:Response)=>{
    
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
    if(error instanceof AppError){
        return res.status(error.statuscode).json({
            message:error.message
        });
    }

    return res.status(500).json({
        message:"internal server error"
    })
}


}

export default ResetPasswordController;