
import { DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError, { calculateDistance, CalculateTimeBasedOnDistance } from "../../utils.js";

const GetNearDonationsService=async(userid:string)=>{

    let now=new Date();
    const ThreeHourFromNow = new Date(Date.now() + 3 * 60 * 60 * 1000);
    //add other filters like daily capacity to accept, servicearea

    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            userId:userid
        }
    });
    
    console.log(ngodata);

   if(!ngodata){
    throw new AppError("ngo data is missing",400);
   }
   
   console.log({city:ngodata.city , locality:ngodata.locality})
    const doantiondata=await prisma.donation.findMany({
        where:{
            status:DonationStatus.AVAILABLE,
            OR:[
                {locality:ngodata?.locality},  //use a geographical radius, for example 10 km, 20 km, or 30 km, instead of relying only on city and locality. later
                {city:ngodata.city}
            ],
            estimatedMeal:{
                lte:ngodata.availableMealCapacity
            },
            estimatedMealUnit:ngodata.availableCapacityUnite,
            expiryDeadLine:{
                     gt:ThreeHourFromNow
            }, 

            // publishedAt:{
            //     gte:new Date(Date.now() - 3 * 60 * 60 * 1000),
            //     lte:new Date()
            // }
        },
        // select:{
        //     donationitems:{
        //           where:{
        //             dietaryTags:ngodata.acceptedDietaryTags
        //           }
        //     }
        // }
    });
    

    if(doantiondata.length==0){
        return [];
    }

    const ngolatitude=Number(ngodata.latitude);
    const ngolongitude=Number(ngodata.longitude);


    const distance=doantiondata.map((x)=>{
    
    const donationlatitude=Number(x.latitude);
    const donationlongitude=Number(x.longitude);    

    if(!ngolatitude || !ngolongitude || !donationlatitude || !donationlongitude){ 
        throw new AppError("longitude or latitude is missing",400)}

    const distance=calculateDistance(ngolatitude,ngolongitude,donationlatitude,donationlongitude);

    return {
             ...x,
             distance:Number(distance.toFixed(2)),
             EstimatedTimeInMinutes:CalculateTimeBasedOnDistance(distance) 
        }}).sort((a,b)=>a.distance-b.distance);
        

    return distance;
    

}

export default GetNearDonationsService;