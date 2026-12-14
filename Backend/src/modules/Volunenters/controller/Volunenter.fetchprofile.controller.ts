import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import FetchProfileInfoService from "../services/Volunenter.fetchprofile.service.js";

const FetchProfileInfo=async(req:Request,res:Response,next:NextFunction)=>{
  const userid=req.User?.id;
  try{

  if(!userid){
    throw new AppError("invalid token or header",400);
  }
  
  const profiledata=await FetchProfileInfoService(userid);

  return res.status(200).json({
    success:true,
    message:"profile successfully fetched !",
    profile:profiledata
  })
  }catch(error){
    next(error);
  }
}

export default FetchProfileInfo;