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


export async function EstimatedTimeToReachAtDonarFromVolunenter(Distancedata:any){
    
     let AverageTime=0;
     let sum=0;

     for(let i=0;i<Distancedata.length;i++){
         sum=sum+Distancedata[i].duration;
     }

     AverageTime=Math.floor((sum/Distancedata.length));

     return AverageTime;
}



export async function CalcualateEstimatedSafeTotalTime(
expiryDeadLine:any,
voluenteersReachingTime:number,
AllClaims:any,
donationgapDuration:number){

  let pickupOtpVerification=5;
  let deliveryOtpVerification=5;
  let extraforunexpectedDelay=15;
  let voluenteersAssignmentTime=15;
  
  
  let actualtime=pickupOtpVerification+
                deliveryOtpVerification+
                extraforunexpectedDelay+
                voluenteersReachingTime+
                voluenteersAssignmentTime
               
               
const safedeliveryDeadline=new Date(
                  new Date(expiryDeadLine).getTime() - donationgapDuration*60*1000);

const now = Date.now();

let EstimatedValidRequestToAccept=AllClaims.map((x:any)=>{
    
    const Totaltime = actualtime + x.estimatedTime;


    const expectedCompletionTime=new Date(
        now + Totaltime * 60 * 1000 
    )

    const slack=Math.floor(
    (safedeliveryDeadline.getTime() -
     expectedCompletionTime.getTime()) / (60 * 1000)
    );

    return {
        ...x,
        safedeliveryDeadline,
        expectedCompletionTime,
        slack
    } 

   })
    
 
 return EstimatedValidRequestToAccept;

}


export const EstimatedTimelines={
    pickupOtpVerification:5,
    deliveryOtpVerification:5,
    voluenteersAssignmentTime:10,

}


export async function CalculateExpectedCompletionTime(
     pickupOtpVerification=0,
     deliveryOtpVerification=0,
     voluenteersAssignmentTime=0,
     volunenteerReachingTimeToDonor=0,
     volunenteerReachingTimeToNgo=0,

){
    
  let now= Date.now();

  let extraforunexpectedDelay=15;

  let Totaltime=pickupOtpVerification+
                             deliveryOtpVerification+
                             voluenteersAssignmentTime+
                             volunenteerReachingTimeToDonor+
                             volunenteerReachingTimeToNgo+
                             extraforunexpectedDelay

   let estimatedTime= new Date(now + Totaltime * 60 * 1000);

   return estimatedTime;
}
