import type { Request,Response} from "express";
import { RestPassword } from "../auth.validate.js";

const ResetPasswordController=async(req:Request,res:Response)=>{
    
    const body=req.body;
    const result=RestPassword.safeParse(body);

    if(!result.data){

    }
}

//Reset passwrod remain

export default ResetPasswordController;