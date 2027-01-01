
import prisma from "../../../db.js";
import AppError, { CalcualateEstimatedSafeTotalTime, NearbyVolunenteersReachingTime } from "../../utils.js";


const ClaimRequestForDonationService=async(donationId:string)=>{

    const donationdata=await prisma.donation.findUnique({
        where:{
            id:donationId
        }
    });
    

    if(!donationdata){
        throw new AppError("Donation Record is missing",400);
    }
    


 const  voluenteersReachingTime=await NearbyVolunenteersReachingTime(donationdata);


    const AllClaims=await prisma.claim.findMany({
        where:{
           donationId:donationdata.id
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

   const now =Date.now();

   const claims=AllClaims.map((x)=>{
         
        return {
           ...x,
           ...CalcualateEstimatedSafeTotalTime(
               voluenteersReachingTime,
               x.estimatedTime,
               donationdata.safeDeliveryDeadline,
               now
           )
        }
    })
   
  
   return claims;

}

export default ClaimRequestForDonationService;