import type { NextFunction,Request,Response } from "express";
import { donorUpdateObject } from "../Validate.donor.js";
import AppError from "../../utils.js";
import UpdateDonorService from "../services/donor.update.profile.Service.js";


const UpdateDonorProfile=async(req:Request,res:Response,next:NextFunction)=>{

  try{

  const body=req.body;
  const donordata=req.User;

  const result=donorUpdateObject.safeParse(body);
  
  if(!result.success){
    throw new AppError("invalid Inputs",400);
  }

   if(!donordata){
    throw new AppError("User id is missing",400);
  }

  const IsdonorUpdate=await UpdateDonorService(result.data,donordata);
   
  if(!IsdonorUpdate){
    throw new AppError("Faild to update the record",500);
  }

  return res.status(200).json({
    message:"donor record get updated successsfully !"
  });


}catch(error){
    next(error);
}

}

export default UpdateDonorProfile;