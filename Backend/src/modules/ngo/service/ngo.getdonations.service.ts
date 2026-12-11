import { DonationStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError, { calculateDistance } from "../../utils.js";

const GetNearDonationsService=async(userid:string)=>{

    // let now=new Date();
    // const oneHourFromNow = new Date(Date.now() + 60 * 60 * 1000);
    //add other filters like daily capacity to accept, servicearea

    const ngodata=await prisma.ngoOrganizations.findUnique({
        where:{
            userId:userid
        }
    })

   if(!ngodata){
    throw new AppError("ngo data is missing",400);
   }
   
   console.log({city:ngodata.city , locality:ngodata.locality})
    const doantiondata=await prisma.donation.findMany({
        where:{
            status:DonationStatus.AVAILABLE,
            OR:[
                {locality:ngodata?.locality},
                {city:ngodata.city}
            ],
        }
    });
    

    if(!doantiondata){
        throw new AppError("donation data is missing",400);
    }

    const ngolatitude=Number(ngodata.latitude);
    const ngolongitude=Number(ngodata.longitude);

    const distance=doantiondata.map((x)=>{

        return {
            ...x,
            distance:calculateDistance(ngolatitude,ngolongitude,Number(x.latitude),Number(x.longitude)),
        }}).sort((a,b)=>a.distance-b.distance);

  

    return distance;
    //publishedat -- we should add filter based on time to reach distance also 
    

}
export default GetNearDonationsService;