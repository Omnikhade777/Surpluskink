import jwt from "jsonwebtoken";
import "dotenv/config"
import crypto from "node:crypto";
import type { ZodIssue } from "zod";
import prisma from "../db.js";
import { AvaibilityStatus, DeliveryRiskStatus } from "../../generated/prisma/enums.js";
import { CalculateRealTimeDistanceAndTime } from "../service/ors.service.js";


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




export async function NearbyVolunenteersReachingTime(entity:any){

      const volunteers=await prisma.volunenters.findMany({
        where:{
            isVerified:true,
            currentStatus:AvaibilityStatus.ACTIVE,
            OR:[
                {serviceArea:entity.city},
                {currentLocation:entity.locality}
            ]
        },
     
      });

        if(!volunteers){
        throw new AppError("No know voluenteers in your area",404)
       }


        const Distancedata=await CalculateRealTimeDistanceAndTime(volunteers,entity);

     
        return  EstimatedTimeToReachAtDonarFromVolunenter(Distancedata);
 
}


export function EstimatedTimeToReachAtDonarFromVolunenter(Distancedata:any){
    
     let AverageTime=0;
     let sum=0;

     for(let i=0;i<Distancedata.length;i++){
         sum=sum+Distancedata[i].duration;
     }
  

     AverageTime=Math.round((sum/Distancedata.length));

     return AverageTime;
}




export const EstimatedTimelines={
    pickupOtpVerification:5,
    deliveryOtpVerification:5,
    voluenteersAssignmentTime:10,
    extraforunexpectedDelay:15

}



export function CalcualateEstimatedSafeTotalTime(
volunenteerReachingTimeToDonor:number,
volunteerReachingTimeToNgo:any,
safedeliveryDeadline:any,
now:any){
 
      let expectedCompletionTime=CalculateExpectedCompletionTime( 
              { 
               pickupOtpVerification:EstimatedTimelines.pickupOtpVerification,
               deliveryOtpVerification:EstimatedTimelines.deliveryOtpVerification,
               voluenteersAssignmentTime:EstimatedTimelines.voluenteersAssignmentTime,
               volunenteerReachingTimeToDonor,
               volunenteerReachingTimeToNgo:volunteerReachingTimeToNgo,
               extraforunexpectedDelay:EstimatedTimelines.extraforunexpectedDelay,
               now
            }
       );
    
    

    const slack=findSlack(safedeliveryDeadline,expectedCompletionTime)


    return {
        safedeliveryDeadline,
        expectedCompletionTime,
        slack
    } 
 
}


export function findSlack(
    safeDeliveryDeadline: Date,
    expectedCompletionTime: Date
) {
    const slack =
        (safeDeliveryDeadline.getTime() -
         expectedCompletionTime.getTime()) / (1000 * 60);

    return Number(slack.toFixed(2));
}



export function CalculateDeliveryRiskStatus(
    slack: number,
    expiryDeadline: Date
) :DeliveryRiskStatus{
    if (Date.now() >= expiryDeadline.getTime()) {
        return "EXPIRED";
    }

    if (slack <= 0) return "UNSAFE";

    if (slack <= 10) return "CRITICAL";

    if (slack <= 30) return "AT_RISK";

    return "SAFE";
}




export function CalculateExpectedCompletionTime(
    { 
     pickupOtpVerification=0,
     deliveryOtpVerification=0,
     voluenteersAssignmentTime=0,
     volunenteerReachingTimeToDonor=0,
     volunenteerReachingTimeToNgo=0,
     extraforunexpectedDelay=0,
     now=Date.now()
}={}

){

  let Totaltime=pickupOtpVerification+
                             deliveryOtpVerification+
                             voluenteersAssignmentTime+
                             volunenteerReachingTimeToDonor+
                             volunenteerReachingTimeToNgo+
                             extraforunexpectedDelay

   let estimatedTime= new Date(now + Totaltime * 60 * 1000);

   return estimatedTime;
}






export function DateAndTime(date:any){

 return date.toLocaleString("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
}).replace(/\b(am|pm)\b/gi, (value:any) => value.toUpperCase());

}
