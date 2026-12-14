import { ClaimeStatus, DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js"
import AppError from "../../utils.js";
import type { claimObject } from "../validate.ngo.js";
import type {z} from "zod";

type MessageData=z.infer<typeof claimObject>

export const CancelledClaimService=async(claimId:string,userid:string,donationid:string,data:MessageData)=>{

    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            userId:userid
        }
    });
    
    if(!ngodata){
        throw new AppError("ngo does not exist",400);
    }
    
    const cancelledinfo=await prisma.$transaction(async(tx)=>{


       const claimdata=await tx.claim.findUnique({

        where: {
            id:claimId,
            ngoId_donationId: {
            ngoId: ngodata.id,
            donationId: donationid
       }
       }
       });
    
    if(!claimdata){
        throw new AppError("claim does not exist ", 400);
    }


    const donationdata=await tx.donation.findUnique({
        where:{
            id:donationid
        }
    });

    if(!donationdata){
        throw new AppError("donation is not valid or missing",400);
    }

    if(claimdata?.status==ClaimeStatus.REJECTED || 
      
      donationdata.status==DonationStatus.DELIVERED){
      throw new AppError("claim is already rejected or delivered ",409);
    }
    
    if(donationdata.status==DonationStatus.PICK_UP || donationdata.status === DonationStatus.PICKUP_ASSIGNED){
        throw new AppError("Donation is already in pickup or delivery process", 409);
    }
     
    if(claimdata.status===ClaimeStatus.APPROVED){

    const CancelledApprovedclaim=await tx.claim.update({
        where:{
            id:claimId, 
            
        },
        data:{
          ...data,
          DONOR_ACTION_REQUIRE:true,   //after donation action, change this value to fasle 
          status:ClaimeStatus.CANCELLED,
          messageForDonar:data.messageForDonar ?? null,
          cancelledAt:new Date()
        }

     });

        return CancelledApprovedclaim;
        
      }else{

           const Cancelledclaim=await tx.claim.update({

            where:{
                id:claimId, 
            },
           data:{
                ...data,
                status:ClaimeStatus.CANCELLED,
                messageForDonar:data.messageForDonar ?? null,
                cancelledAt:new Date()
           }});


       return Cancelledclaim;
      }

    });

    return cancelledinfo;
    
}