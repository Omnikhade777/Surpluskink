import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import ClaimDonationService from "../service/ngo.claim.donation.service.js";
import { claimObject } from "../validate.ngo.js";
import { success } from "zod";

const ClaimDonationController=async(req:Request,res:Response,next:NextFunction)=>{
   
    const donationid=req.params.id;
    const userid=req.User?.id;
    const body=req.body;
    const result=claimObject.safeParse(body);

    try{

    if(!result.success){
        throw new AppError("invalid inputs",400);
    }

    if(typeof donationid!="string" || !userid){
        throw new AppError("invalid donationId or donationId is missing",400)
    }

    const Isclaimed=await ClaimDonationService(donationid,userid,result.data);

    return res.status(201).json({
        success:true,
        message:"donation claimed successfully !",
        data:Isclaimed
    })
   
 }catch(error){
    next(error);
 }

}

export default ClaimDonationController