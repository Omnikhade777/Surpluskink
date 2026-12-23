import axios from "axios"
import type { donationObject } from "../modules/donation/validate.donation.js";
import type {z} from "zod";

interface locationPoints{
    longitude:string,
    latitude:string
}



export async function CalculateRealTimeDistanceAndTime(volunentersPoints:locationPoints[],Destination:locationPoints){
  
    const Response=await axios.post("https://api.heigit.org/openrouteservice/v2/matrix/driving-car",{
                 
                               locations:[
                                 ...volunentersPoints.map(v=>[v.longitude,v.latitude]),
                                 [Destination.longitude,Destination.latitude]
                               ],
                               sources:volunentersPoints.map((_,index)=>String(index)),
                               destinations:[String(volunentersPoints.length)],
                               metrics: ["distance", "duration"]
                              
                               },{
                                
                            headers: {

                                    Authorization: process.env.ORS_API_KEY!,
                                    "Content-Type": "application/json"
                                }
                        }
                 );

}