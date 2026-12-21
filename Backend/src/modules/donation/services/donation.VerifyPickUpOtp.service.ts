import { DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";
import bcrypt from "bcrypt";

const   GetPickUpOtpService=async(donationId:string)=>{

    const otp=await prisma.donation.findFirst({
        where:{
            id:donationId,
            status:DonationStatus.PICKUP_ASSIGNED
        },
        select:{
            pickUpOtp:true
        }
    })
    
    if(!otp){
        throw new AppError("otp is missing",404);
    }

    return otp;
}


export default GetPickUpOtpService;