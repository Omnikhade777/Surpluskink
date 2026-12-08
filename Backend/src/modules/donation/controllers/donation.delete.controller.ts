import type {Request,Response, NextFunction } from "express"
import AppError from "../../utils.js";
import DeleteDonationService from "../services/donation.delete.service.js";

export const DonationDeleteController=async(req:Request,res:Response,next:NextFunction)=>{
    try{

     const donationId= req.params.donationId;
     
     if(!donationId || typeof donationId !=="string" ){
        throw new AppError("Id is missing",400);
     }

     await DeleteDonationService(donationId);
     
     return res.status(200).json({
        succes:true,
        message:"donation is deleted successfully !"
     });

    }catch(error){

        next(error);
    }

} 
