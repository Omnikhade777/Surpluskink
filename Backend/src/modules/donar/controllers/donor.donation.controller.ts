import type {Request,Response, NextFunction } from "express";
import {TotalDonationsService } from "../services/donor.donation.service.js";
import AppError from "../../utils.js";
import type { DonationStatus } from "../../../../generated/prisma/enums.js";


export const TotalDonations=async(req:Request,res:Response,next:NextFunction)=>{
try{

      const userid=req.User?.id; 
      const {sort,status}=req.query;

      if(!userid){
        throw new AppError("userId is missing",400);
      }

      const donations=await TotalDonationsService(userid,
        {
        sort: typeof sort==="string"? sort:undefined,
        status: typeof status==="string"?status as DonationStatus:undefined
    });

      if(donations.donationdata?.length==0){
        return res.status(200).json({
            message:"no donations"
        });
      }

      return res.status(200).json({
        success:true,
        message:"fetched all donations successfully !",
        data:donations.donationdata,
        count:donations.totaldonationcount
      });

    }catch(error){
        next(error)
    }
}
