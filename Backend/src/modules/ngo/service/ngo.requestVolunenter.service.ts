import { PickupStatus } from "../../../../generated/prisma/enums.js";
import prisma from "../../../db.js";
import { CalculateRealTimeDistanceAndTime } from "../../../service/ors.service.js";
import AppError, { CalculateDeliveryRiskStatus, CalculateExpectedCompletionTime, EstimatedTimelines, findSlack } from "../../utils.js";


const RequestVolunenterService=async(claimId:string,volunenterId:string)=>{
     
    const pickupdata=await prisma.pickUps.findUnique({
        where:{
            claimId:claimId
        },
        include:{
            claim:{
                include:{
                donation:true,
                ngoOrganization:true
                }}
        }
    });

    if(!pickupdata){
        throw new AppError("invalid Pickup , PickUp is not assigned to Claim !",404)
    }
    
    if(pickupdata.status!==PickupStatus.WAITING_FOR_VOLUNTEER){
        throw new AppError("invalid request pickup is alredy in process",400)
    }

    if(!pickupdata.claim)throw new AppError("No claim associated for this Pickup",404);

    const voluenteersdata=await prisma.volunenters.findUnique({
        where:{
            id:volunenterId
        }
    });

    if(!voluenteersdata){
        throw  new AppError("Voluenteersdata is missing",404);
    }
    
    const Distancedata=await CalculateRealTimeDistanceAndTime([pickupdata.claim.donation],voluenteersdata)
     

    const estimatedtime=CalculateExpectedCompletionTime({ 
                           pickupOtpVerification:EstimatedTimelines.pickupOtpVerification,
                           deliveryOtpVerification:EstimatedTimelines.deliveryOtpVerification,
                           voluenteersAssignmentTime:EstimatedTimelines.voluenteersAssignmentTime,
                           volunenteerReachingTimeToDonor:Distancedata[0]?.duration,
                           volunenteerReachingTimeToNgo:pickupdata.claim.estimatedTime ?? undefined,
                           extraforunexpectedDelay:EstimatedTimelines.extraforunexpectedDelay
                        });

    if(!pickupdata.claim.donation.safeDeliveryDeadline){
        
        throw new AppError("No Donation is associated with this Claim",404)
    }                    



    const slack=findSlack(pickupdata.claim.donation.safeDeliveryDeadline,estimatedtime);
     
    const deliveryRiskStatus=CalculateDeliveryRiskStatus(slack,pickupdata.claim.donation.expiryDeadLine!);
            
            const isupdated=await prisma.donation.update({
                where:{
                    id:pickupdata.claim.donation.id
                },
                data:{
                    deliveryRiskStatus:deliveryRiskStatus
                }
              });
    
              if(!isupdated){
                 throw new AppError("updation of riskstatus failed !",500)
              }


    if(slack<0){
        throw new AppError(`Deliverty is not possible for this ngo ! . because slack is ${slack} min `,409)
    }
    
    const volunenteroffer=await prisma.volunenterOffer.create({
        data:{
            volunteer_id:volunenterId,
            pickupId:pickupdata.id
        }
    });


    if(!volunenteroffer){
        throw new AppError("request failed",400);
    }
    
    
    return {volunenteroffer,deliveryRiskStatus};
}

export default RequestVolunenterService;