import type { Request,Response,NextFunction } from "express";
import { updatedonationObject } from "../validate.donation.js";
import AppError from "../../utils.js";
import UpdateDonationService from "../services/donation.update.service.js";
const UpdateDonationController=async(req:Request,res:Response,next:NextFunction)=>{
    
    const body=req.body;
    const result=updatedonationObject.safeParse(body);
     // the donation id from forntend in params 
    if(!result.success){
       throw new AppError("invalid inputs",400);
    }

    const updateDonation=await UpdateDonationService(result.data);
}

export default UpdateDonationController;