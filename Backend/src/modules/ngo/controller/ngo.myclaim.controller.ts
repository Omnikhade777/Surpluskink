import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import GetMyAllClaimsService from "../service/ngo.myclaim.service.js";

const GetMyAllClaims=async(req:Request,res:Response,next:NextFunction)=>{
  const userId=req.User?.id;

try{

  if(typeof userId != "string"){
    throw new AppError("userid is missing",400);
  }

  const data=await GetMyAllClaimsService(userId)

  return res.status(200).json({
    success:true,
    message:"All claims Fetched Successfully !",
    data:data
  });
 }catch(error){
    next(error);
 }
}

export default GetMyAllClaims;