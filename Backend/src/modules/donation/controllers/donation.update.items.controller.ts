import type {Request,Response, NextFunction } from "express";
import { updatedonationitemObject } from "../validate.donation.js";
import AppError from "../../utils.js";
import UpdateDonationitemsService from "../services/donation.update.items.service.js";


const UpdateItemsController=async(req:Request,res:Response,next:NextFunction)=>{
   const body=req.body;
   const ItemId=req.params.Id;

   try{
   const result=updatedonationitemObject.safeParse(body);
   
   if(!result.success){
    throw new AppError("invalid inputs",400,result.error.issues);
   }
   console.log(result.data)

    if(typeof ItemId !=="string"){
    throw new AppError("invalid inputs",400);
   }
    
   const updateitemRecord=await UpdateDonationitemsService(result.data,ItemId);

   return res.status(200).json({
    success:true,
    message:"record update successfully !",
    itemId:updateitemRecord.id,
    donationid:updateitemRecord.donationId
   });

    }catch(error){
        next(error);
    }

}

export default UpdateItemsController;