import prisma from "../../../db.js"

export const PublishDonationService=async(donationId:string)=>{
       
    const donationdata=await prisma.donation.findUnique({
        where:{
            id:donationId
        }
    });

    
    // get the city 
    // filter the donations by city/isactive/isverified
    //calculate geographical distance 

}