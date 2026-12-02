import jwt from "jsonwebtoken";
import "dotenv/config"
import crypto from "node:crypto";


class AppError extends Error{
    statuscode:number;
    constructor(message:string,statucode:number){
        super(message);
        this.statuscode=statucode;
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