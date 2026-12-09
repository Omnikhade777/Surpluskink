import type { Request,Response,NextFunction } from "express";
import AppError, { calculateDistance } from "../../utils.js";
import { PublishDonationService } from "../services/donation.publis.donation.service.js";

const PublishDonationConttroller=async(req:Request,res:Response,next:NextFunction)=>{
      const donationid=req.params.donationId;

      if(typeof donationid !=="string"){
        throw new AppError("invalid donation Id",400);
      }

      const publishdonation= await PublishDonationService(donationid)
      const distance=calculateDistance(20.7002,77.0082,20.9320,77.7523);
      return res.json({
        distance
     })
}

export default PublishDonationConttroller;