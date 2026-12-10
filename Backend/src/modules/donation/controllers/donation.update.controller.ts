import type { Request,Response,NextFunction } from "express";
import { updatedonationObject } from "../validate.donation.js";
import AppError from "../../utils.js";
import UpdateDonationService from "../services/donation.update.service.js";
const UpdateDonationController=async(req:Request,res:Response,next:NextFunction)=>{
    
    try{
    const body=req.body;
    const donationId=req.params.donationId;
    const result=updatedonationObject.safeParse(body);

    if(!result.success || typeof donationId!=="string"){
       throw new AppError("invalid inputs",400);
    }
  
    const updateDonation=await UpdateDonationService(result.data,donationId);

    return res.status(200).json({
        success:true,
        message:"donation updated Successfully !",
        donationId:updateDonation.id
    });

  }catch(error){
    
    next(error);
  }
}

export default UpdateDonationController;