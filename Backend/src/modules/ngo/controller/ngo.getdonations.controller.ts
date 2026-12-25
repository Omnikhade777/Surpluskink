import type { Request,Response,NextFunction } from "express";
import GetNearDonationsService from "../service/ngo.getdonations.service.js";
import AppError from "../../utils.js";

const GetNearDonations=async(req:Request,res:Response,next:NextFunction)=>{
    
    const userid="0ab35d4b-3c5d-480b-91c6-ad5c04483906";
    if(!userid){
        throw new AppError("invlid user",400);
    }
    const donationdata=await GetNearDonationsService(userid);
    
    return res.status(200).json({
        success:true,
        message:"donation data fetched successfully",
        data:donationdata
    })
}

export default GetNearDonations;