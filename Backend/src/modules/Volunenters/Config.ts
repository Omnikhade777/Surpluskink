import type { PickupStatus } from "../../../generated/prisma/enums.js";
import prisma from "../../db.js";
import bcrypt from "bcrypt";
import { OtpObject } from "./Validate.Volunenters.js";
import AppError from "../utils.js";


export async function FetchPickupData(id:string,volunenteerId:string,status:PickupStatus){
      
    return await prisma.pickUps.findFirst({
     where:{
            id,
            volunteerAssignedId:volunenteerId,
            status:status

        },
        include:{
            claim:{
                include:{
                    donation:true
                }
            }
        }
    });
    
}


export async function VerifyOtp(Plain_otp:string,Hash_otp:string){
    
       return await bcrypt.compare(Plain_otp,Hash_otp);
       
}


export async function Hash_otp(otp:string){
    
    return await bcrypt.hash(otp,10)
}


interface body{
   otp:string
}

export async function Pre_Check_For_Inputs(pickupId:string,volunenteerId:string,data:body){
         
        const result=OtpObject.safeParse(data);

        if(!result.success){
          
            throw new AppError("otp must be of 6 digits",400);
        }

        const otp=result.data;
    
        if(!pickupId || typeof pickupId !== "string"){
            
            throw new AppError("pickUp Id is missing",400);
    
        }

        if(!volunenteerId || typeof volunenteerId !== "string"){
    
            throw new AppError("invalid user, Failed to extract the userId from token",400);
        }
    
    return {
        otp,
        volunenteerId,
        pickupId
    }

}