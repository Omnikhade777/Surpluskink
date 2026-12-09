import jwt from "jsonwebtoken";
import "dotenv/config"
import crypto from "node:crypto";
import type { ZodIssue } from "zod";




class AppError extends Error{
    statuscode:number;
    error?:ZodIssue[];
    constructor(message:string,statucode:number,error?:ZodIssue[]){
        super(message);
        this.statuscode=statucode;
        
        if(error){
            this.error=error
        }
    }
}

export default AppError;



interface userdata{
    id:string,
    role:string
}
export function createtoken(data:userdata):string{
 const token=jwt.sign({id:data.id,userRole:data.role},process.env.JWT_SECREATE!);
 return token;
}


export async function generateOtp(){
    const otp= crypto.randomInt(100000,1000000).toString();
    return otp;
}

