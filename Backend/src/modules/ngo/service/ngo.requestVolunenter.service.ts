import { PickupStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";

interface volunenterRequestData{
      volunteer_id:string
}

const RequestVolunenterService=async(claimId:string,volunenterdata:volunenterRequestData[])=>{
     
    const pickupdata=await prisma.pickUps.findUnique({
        where:{
            claimId:claimId
        }
    });

    if(!pickupdata){
        throw new AppError("invalid Pickup , PickUp is not assigned to Claim !",404)
    }
    
    if(pickupdata.status!==PickupStatus.WAITING_FOR_VOLUNTEER){
        throw new AppError("invalid request pickup is alredy in process",400)
    }
    

    const volunenteroffer=await prisma.volunenterOffer.createMany({

        data:volunenterdata.map((volunenter)=>{
            return {
                volunteer_id:volunenter.volunteer_id,
                pickupId:pickupdata.id
            }
        }),
        skipDuplicates:true
    });


    if(volunenteroffer.count == 0){
        throw new AppError("request failed",400);
    }
    
    
    return volunenteroffer;
}

export default RequestVolunenterService;