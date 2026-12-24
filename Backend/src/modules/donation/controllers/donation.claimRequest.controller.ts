import type {Request,Response, NextFunction } from "express";
import AppError from "../../utils.js";
import ClaimRequestForDonationService from "../services/donation.claimRequest.service.js";

const ClaimRequestForDonation=async(req:Request,res:Response,next:NextFunction)=>{
  
    const donationId=req.params.donationId;
    const donationgapDuration=req.params.Timeduration;

    
    if(!donationId || typeof donationId !="string"){
        throw new AppError("invalid donation or please provide the donation details",400);
    }

    if(!donationgapDuration || typeof donationgapDuration !=="string"){

        throw new AppError("invalid duration gap",400)
    }
    
    try{

    const claimRequestdata=await ClaimRequestForDonationService(donationId,donationgapDuration);

    return res.status(200).json({
        success:true,
        message:"Fetched all the claim Request",
        data:claimRequestdata
    })

      }catch(error){

        next(error);

      }
}

export default ClaimRequestForDonation;