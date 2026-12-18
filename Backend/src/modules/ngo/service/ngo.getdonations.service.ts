
import { DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError, { calculateDistance, CalculateTimeBasedOnDistance } from "../../utils.js";

//it need some nurishment

const GetNearDonationsService=async(userid:string)=>{

    const now = new Date();

    const today = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Kolkata",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
          }).format(now);

   const startOfToday = new Date(
           `${today}T00:00:00+05:30`
         );

    const startOfTomorrow = new Date(
       startOfToday.getTime() + 24 * 60 * 60 * 1000
      );

    const ThreeHourFromNow = new Date(Date.now() + 3 * 60 * 60 * 1000);
    //add other filters like daily capacity to accept, servicearea
   
    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            userId:userid
        }
    });
    
    

    if(!ngodata){
       throw new AppError("ngo data is missing",400);
    }
    
    if(ngodata.availableMealCapacity == null || ngodata.availableMealCapacity ==0){
        
        throw new AppError("available MealCapacity is 0",400)
    }

    if(ngodata.acceptedDietaryTags.length==0){
        throw new AppError("acceptedDietaryTags are missing",400)
    }


    const doantiondata=await prisma.donation.findMany({

        where:{
            status:DonationStatus.AVAILABLE,
            OR:[
                {locality:ngodata?.locality},  //use a geographical radius, for example 10 km, 20 km, or 30 km, instead of relying only on city and locality. later
                {city:ngodata.city},
                {city:ngodata.serviceArea}
            ],
            // estimatedMeal:{
            //     some:{},
                //    every:{
                //      lte:ngodata.availableMealCapacity
                //    }  
            //     lte:ngodata.availableMealCapacity // here is some thing that gives internal server error
            // },
            estimatedMealUnit:ngodata.availableCapacityUnite,
            donationitems:{
               some:{},
                every:{
                    dietaryTags:{
                        in:ngodata.acceptedDietaryTags
                    }
                }
            },
            availableFrom:{
                lte:ngodata.pickupAvailableUntile

            },
            availableTill:{
                gte:ngodata.pickupAvailableFrom
            },

            // expiryDeadLine:{
            //         gt:now,  //Is three hours enough for the NGO to claim, assign a volunteer, pick up and deliver the donation?
            //         lt:startOfTomorrow                      //you may eventually want to calculate the required time using estimated pickup and delivery duration.
            //  }, 

           publishedAt: {
               gte: startOfToday,
               lt: startOfTomorrow
            }
        },

        include:{
            donationitems:true
        }
        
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