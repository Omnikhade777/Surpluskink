import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import ApproveClaimService from "../services/donation.Approve.claim.service.js";
import { ResponseForNgo } from "../validate.donation.js";

const ApproveClaimController=async(req:Request,res:Response,next:NextFunction)=>{

  const { ngoId, donationId, claimId,estimatedTimeToReachNgo }=req.params;
  const result=ResponseForNgo.safeParse(req.body);
 
  if(!ngoId && !donationId && !claimId){
    throw new AppError("query parameters are missing",400);
  }
  
  if(typeof ngoId !=="string" ||typeof donationId !=="string" ||typeof claimId !=="string" || typeof estimatedTimeToReachNgo !== "string"){
    throw new AppError("invalid types of query parameters",400)
  }
   
  if(!result.success){
    throw new AppError("invalid input response",400);
  }

  try{

  const Data=await ApproveClaimService(ngoId,donationId,claimId,Number(estimatedTimeToReachNgo),result.data);

  return res.status(200).json({

    success:true,
    message:"claim is approved successfully !",
    EstimatedTimelines: Data.EstimatedTime,
    SafeDeliveryDeadline:Data.safeDeliveryDeadline,
    slackMinutes:Data.slack,
    donationId: Data.donationId,
    ngoid: Data.ngoid,
    claimId: Data.claimId

  });


   }catch(error){
     
    next(error);
    
   }
}

export default ApproveClaimController;