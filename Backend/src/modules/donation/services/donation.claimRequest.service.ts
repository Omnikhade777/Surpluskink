import { AvaibilityStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import { CalculateRealTimeDistanceAndTime } from "../../../service/ors.service.js";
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
    

    const volunteers=await prisma.volunenters.findMany({
        where:{
            isVerified:true,
            currentStatus:AvaibilityStatus.ACTIVE,
            // OR:[
            //     {serviceArea:donationdata.city},
            //     {currentLocation:donationdata.locality}
            // ]
        },
     
    });
    

    if(!volunteers){
        throw new AppError("No know voluenteers in your area",404)
    }


    const Distancedata=await CalculateRealTimeDistanceAndTime(volunteers,{
                "latitude":donationdata.latitude,
                "longitude":donationdata.longitude
                });

    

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