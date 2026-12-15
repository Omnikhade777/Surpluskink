import prisma from "../../../db.js";
import AppError from "../../utils.js";

const ClaimRequestForDonationService=async(donationId:string)=>{
    const donationdata=await prisma.donation.findUnique({
        where:{
            id:donationId
        }
    });

    if(!donationdata){
        throw new AppError("Donation Record is missing",400);
    }

    const AllClaims=await prisma.claim.findMany({
        where:{
            donationId:donationdata.id,
        },
        orderBy:[{
                  estimatedDistance:"asc",
                },
                {
                  estimatedTime:"asc"
                }]
       });

       

    if(AllClaims.length==0){

      throw new AppError("No Claims for this donation",400);

    }

   return AllClaims;

}

export default ClaimRequestForDonationService;