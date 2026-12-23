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



export function calculateDistance(lat1: number,lon1: number,lat2: number,lon2: number):number{
  const R = 6371;

  const toRadians = (degree: number) => {
    return (degree * Math.PI) / 180;
  };

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
  
}



export function CalculateTimeBasedOnDistance(distance:number):number{
    const time=(distance/30) //can change the speed 
    return Math.ceil(time*60);
}



export function CalcualateEstimatedSafeTotalTime(
expiryDeadLine:string,
volunenterReachingTime:string,
Doar_Ngo_Traval_Time:string,
Pickup_Otp_verification_Time:string,
deliveryOtp_verification_time:string,
Deliver_Before:string){

    const safeDeadline=(expiryDeadLine)-Deliver_Before;
    
}