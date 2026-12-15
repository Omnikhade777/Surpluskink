import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import ApproveClaimService from "../services/donation.Approve.claim.service.js";

const ApproveClaimController=async(req:Request,res:Response,next:NextFunction)=>{
  const { ngoId, donationId, claimId }=req.params;
  
  if(!ngoId && !donationId && !claimId){
    throw new AppError("query parameters are missing",400);
  }
  
  if(typeof ngoId !=="string" ||typeof donationId !=="string" ||typeof claimId !=="string"){
    throw new AppError("invalid types of query parameters",400)
  }

  try{

  const ApproveClaimData=await ApproveClaimService(ngoId,donationId,claimId);

   }catch(error){
     
    next(error);
    
   }
}

export default ApproveClaimController;