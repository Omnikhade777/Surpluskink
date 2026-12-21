import { ClaimeStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";

const GetDeliveryOtpService=async(userId:string,claimid:string)=>{
   
    const ngodata= await prisma.ngoOrganizations.findUnique({
        where:{
           userId:userId
        }
    });

    if(!ngodata){
        throw new AppError("OTP not found in your Records",404)
    }

    const otp=await prisma.claim.findFirst({
        where:{
            id:claimid,
            status:ClaimeStatus.APPROVED,
            ngoId:ngodata.id
        },
        select:{
            deliveryOtp:true
        }
    });

    if(!otp){
        throw new AppError("No otp found In your Record",404);
    }
     
    return otp;
}

export default GetDeliveryOtpService;