import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import ApproveClaimService from "../services/donation.Approve.claim.service.js";
import { ResponseForNgo } from "../validate.donation.js";

const ApproveClaimController=async(req:Request,res:Response,next:NextFunction)=>{
  const { ngoId, donationId, claimId }=req.params;
  const result=ResponseForNgo.safeParse(req.body);
   console.log(result.data)
  if(!ngoId && !donationId && !claimId){
    throw new AppError("query parameters are missing",400);
  }
  
  if(typeof ngoId !=="string" ||typeof donationId !=="string" ||typeof claimId !=="string"){
    throw new AppError("invalid types of query parameters",400)
  }
   
  if(!result.success){
    throw new AppError("invalid input response",400);
  }

     console.log(result.data)

  try{

  const ApproveClaimData=await ApproveClaimService(ngoId,donationId,claimId,result.data);

  return res.status(200).json({
    success:true,
    message:"claim is approved successfully !",
    data:ApproveClaimData
  })

   }catch(error){
     
    next(error);
    
   }
}

export default ApproveClaimController;