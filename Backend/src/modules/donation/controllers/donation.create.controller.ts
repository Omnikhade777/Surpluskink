import type { Request,Response,NextFunction } from "express";
import { donationObject } from "../validate.donation.js";
import AppError from "../../utils.js";
import CreateDonationService from "../services/donation.create.service.js";

const CreatDonationController=async(req:Request,res:Response,next:NextFunction)=>{
    try{

     const body=req.body;
     const userId=req.User?.id;
     const result=donationObject.safeParse(body);

     if(!result.success || typeof userId !== "string"){
             console.log(result.error?.issues)
        throw new AppError("invalid data",400);
     }
     
     const donation=await CreateDonationService(result.data,userId);
     
     return res.status(201).json({
        success:true,
        message:"donation record is created",
        donationId:donation.id,
        donarId:donation.donarId,
     });

    }catch(error){
        next(error);
    }
}

export default CreatDonationController;