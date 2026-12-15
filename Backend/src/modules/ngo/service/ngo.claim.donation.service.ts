import { DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";
import { claimObject } from "../validate.ngo.js";
import type {z} from "zod";

type claimdataobject=z.infer<typeof claimObject>

const ClaimDonationService=async(donationId:string,userid:string,data:claimdataobject,distance:number,time:number)=>{
     
    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            userId:userid
        }
    });
   

    if(!ngodata){
      throw new AppError("ngo data is missing",400)
    };


    if(!ngodata?.isVerified){
        throw new AppError("ngo is not verified",400);
    }


    const claimedoperation=await prisma.$transaction(async(tex)=>{
         
        const donationdata=await tex.donation.findUnique({
        where:{
            id:donationId
        }
    });

    if(!donationdata){
        throw new AppError("donation data not found",400);
    }
    
    if(donationdata.status!=DonationStatus.AVAILABLE){
        throw new AppError("donation is not available",400);
    }

    const isclaimexist=await tex.claim.findUnique({
        where:{
            ngoId_donationId: {
            ngoId: ngodata.id,
            donationId:donationdata.id
       }
        }
    });

    if(isclaimexist){
        throw new AppError("claim for this donation already exist",400)
    }
     
    const claimdata=await tex.claim.create({
        data:{
            ...data,
            ngoId:ngodata.id,
            donationId:donationdata.id,
            messageForDonar:data.messageForDonar ?? null,
            estimatedDistance:distance,
            estimatedTime:time
        }
    });

      return claimdata;

    });

    return claimedoperation;
    
}

export default ClaimDonationService;

// ea2a1d87-3548-46ad-845f-cc7d6a2e5b7f