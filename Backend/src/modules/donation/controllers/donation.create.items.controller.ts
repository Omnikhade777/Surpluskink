import type {Request,Response, NextFunction } from "express";
import { donationItems } from "../validate.donation.js";
import AppError from "../../utils.js";
import CreateItemService from "../services/donation.create.items.controller.js";

const CreateDonationitems=async(req:Request,res:Response,next:NextFunction)=>{
  const body=req.body;
  const result=donationItems.safeParse(body);
  try{

       if(!result.success || typeof req.query.donationId !== "string"){
          throw new AppError("invalid inputs",400);
       }
  
        const createitems=await CreateItemService(result.data,req.query.donationId);

        return res.status(201).json({
            success:true,
            message:"items are created Successfully !",
            itemId:createitems.id
        })

    }catch(error){
        next(error);
    }
}
export default CreateDonationitems;