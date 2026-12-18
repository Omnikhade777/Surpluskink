import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import GetNearByVolunenterService from "../service/ngo.volunenter.get.service.js";
import { requireVehicleObject } from "../validate.ngo.js";
import { success } from "zod";

const GetNearByVolunentercontroller=async(req:Request,res:Response,next:NextFunction)=>{

  const claimId=req.params.claimId;
  // const result=requireVehicleObject.safeParse(req.body);

  // if(!result.success){
  //   throw new AppError("invalid vehicle selection",400);
  // }

  if(!claimId || typeof claimId !== "string"){
    throw new AppError("invalid claimId",400);
  }

  try{

  const getvolunenters=await GetNearByVolunenterService(claimId);
   
  return res.status(200).json({
    success:true,
    message:"data fetched successfully !",
    data:getvolunenters
  });

     
  }catch(error){

    next(error);

  }


}

export default GetNearByVolunentercontroller;