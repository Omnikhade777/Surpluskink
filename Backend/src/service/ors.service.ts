import axios from "axios"
import "dotenv/config";

interface locationPoints{
    longitude:string,
    latitude:string
}



export async function CalculateRealTimeDistanceAndTime(OriginPoints:locationPoints[],Destination:locationPoints){
    
  
    const Response=await axios.post("https://api.heigit.org/openrouteservice/v2/matrix/driving-car",{
                 
                               locations:[
                                 ...OriginPoints.map(v=>[v.longitude,v.latitude]),
                                 [Destination.longitude,Destination.latitude]
                               ],
                               sources:OriginPoints.map((_,index)=>String(index)),
                               destinations:[String(OriginPoints.length)],
                               metrics: ["distance", "duration"]
                              
                               },{
                                
                            headers: {

                                    Authorization:process.env.ORS_API_KEY!,
                                    "Content-Type": "application/json"
                                }
                        }
                 );


  
    const data=[...OriginPoints].map((x,index)=>({

                ...x,
                distance:Math.round((Response.data.distances[index][0] / 1000) * 100) / 100,
                distanceUnit:"km",
                duration:Math.round((Response.data.durations[index][0] / 60) * 100) / 100,
                durationUnit:"min"
             
    }));


return data;


}