import type {z} from "zod";
import { AvaibilityStatus, ClaimeStatus, Vehicles } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import AppError from "../../utils.js";
import type { requireVehicleObject } from "../validate.ngo.js";

// type vehicletype=z.infer<typeof requireVehicleObject>

const GetNearByVolunenterService=async(claimId:string)=>{

    // const Isvehicleset=await prisma.claim.update({
    //     where:{
    //         id:claimId
    //     },
    //     data:{
    //         requireVehicle:vehicle.requireVehicle
    //     }
    // });

    // if(!Isvehicleset){
    //    throw new AppError("vehicle type is not assigned",400)
    // }
   
     const claimdata=await prisma.claim.findUnique({
        where:{
            id:claimId,
        },
        include:{
            donation:true,
            ngoOrganization:true
        }
     });

    if(!claimdata){
        throw new AppError("claim record is missing or deleted",404);
    }

    if(claimdata.status!==ClaimeStatus.APPROVED){
        throw new AppError("claim is not approved",409)
    }
    
    const IspickupValid=await prisma.pickUps.findUnique({
        where:{
            claimId:claimdata.id
        }
    });

    if(!IspickupValid){
        throw new AppError("There is no pickup for this cliam id",404);
    }

    const volunenterdata=await prisma.volunenters.findMany({
        
        where:{
            isVerified:true,
            // serviceArea:claimdata.donation.droppingAdd,
            currentStatus:AvaibilityStatus.ACTIVE,
            // currentLocation:claimdata.donation.pickUpAddr,
            // maxCapacity:{
            //     gte:claimdata.donation.estimatedMeal
            // },
            // maxCapacityUnite:{
            //     equals:claimdata.donation.estimatedMealUnit
            // },
            // availableFrom:{
            //     lte:claimdata.donation.availableTill
            // },
            // availableTill:{
            //     gt:claimdata.donation.availableFrom
            // },
            // vehicleType:claimdata.requireVehicle

            //also match the time the estimated time that take to pickup the dilivery,drop the dilivery means the total time should mathc or should be less that expiry
        }
    });

    return volunenterdata;
}

export default GetNearByVolunenterService;