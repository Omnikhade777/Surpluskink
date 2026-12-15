import { AvaibilityStatus, ClaimeStatus, DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";

const ApproveClaimService=async(ngoid:string,donationId:string,claimId:string)=>{
      
    const donationdata=await prisma.donation.findUnique({
        where:{
            id:donationId
        }
    });

    if(!donationdata){
        throw new AppError("Donation Record is missing",400);
    }

    if(donationdata.status==DonationStatus.RESERVED){
        throw new AppError("This donation is already reserved",400);
    }
    
    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            id:ngoid
        }
    });

    if(!ngodata){
        throw new AppError("Ngo record is missing",400);
    }

    if(ngodata.status==AvaibilityStatus.CLOSED || 
       ngodata.status==AvaibilityStatus.INACTIVE||
       ngodata.status==AvaibilityStatus.SUSPENDED
    ){
        throw new AppError("Ngo is not Active",400)
    }

    if(donationdata.status==DonationStatus.AVAILABLE){

        const approveclaimoperation=await prisma.$transaction(async(tx)=>{

            const approveclaim=await tx.claim.update({
                where:{
                    id:claimId,
                    ngoId_donationId:{
                        ngoId:ngodata.id,
                        donationId:donationdata.id
                    }
                },
                data:{
                       status:ClaimeStatus.APPROVED,
                       approvalExpiresAt:"provide the body",
                       approvedAt:new Date(),
                       //add response at or response message
                     }
             });
             
                  await tx.donation.update({
                    where:{
                        id:approveclaim.donationId
                    },
                    data:{
                        status:DonationStatus.RESERVED
                    }
                });

           
        });
       
        return approveclaimoperation;
      

    }

}

export default ApproveClaimService;