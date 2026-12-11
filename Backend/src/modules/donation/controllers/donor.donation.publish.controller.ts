import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import { PublishDonationService } from "../services/donation.publis.donation.service.js";


const PublishDonationConttroller=async(req:Request,res:Response,next:NextFunction)=>{
      const donationid=req.params.donationId;

    try{
    
      if(typeof donationid !=="string"){
        throw new AppError("invalid donation Id",400);
      }

      const publishdonation= await PublishDonationService(donationid);

    
      return res.status(200).json({
        success:true,
        message:"donation published successfully",
        publishedfor:publishdonation.id
      });
      
    }catch(error){
      next(error);
    }

}

export default PublishDonationConttroller;