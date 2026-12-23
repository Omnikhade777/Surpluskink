import axios from "axios"
import "dotenv/config";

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

                                    Authorization:process.env.ORS_API_KEY!,
                                    "Content-Type": "application/json"
                                }
                        }
                 );


  
    const data=[...volunentersPoints].map((x,index)=>({

                ...x,
                distance:Response.data.distances[index][0],
                duration:Response.data.durations[index][0]
             
    }));


    return data;


}