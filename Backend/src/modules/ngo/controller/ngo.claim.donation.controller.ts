import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import ClaimDonationService from "../service/ngo.claim.donation.service.js";
import { claimObject } from "../validate.ngo.js";

const ClaimDonationController=async(req:Request,res:Response,next:NextFunction)=>{
   
    const donationid=req.params.id;
    const userid=req.User?.id;
    const body=req.body;
    const distance=req.query.distance;
    const time=req.query.time;
    const result=claimObject.safeParse(body);

    try{
    
    if(!result.success){
        console.log(result.error.issues)
        throw new AppError("invalid inputs",400);
    }

    if(typeof donationid!="string" || !userid){
        throw new AppError("invalid donationId or donationId is missing",400)
    }
    
    if (typeof distance !== "string" || typeof time !== "string") {
        throw new AppError("Invalid query parameters", 400);
       }

    const distanceValue = Number(distance);
    const timeValue = Number(time);

    if (!Number.isFinite(distanceValue) ||!Number.isFinite(timeValue)) {
       throw new AppError("Invalid distance or time", 400);
     }


    const Isclaimed=await ClaimDonationService(donationid,userid,result.data,distanceValue,timeValue);

    return res.status(201).json({
        success:true,
        message:"donation claimed successfully !",
        data:Isclaimed
    })
   
 }catch(error){
    console.log(error)
    next(error);
 }

}

export default ClaimDonationController