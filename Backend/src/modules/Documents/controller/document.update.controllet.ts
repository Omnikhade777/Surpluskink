import type { Request,Response,NextFunction } from "express";
import { documentUpdate } from "../Validate.js";
import AppError from "../../utils.js";
import UpdateDocuementService from "../services/document.update.service.js";

const UpdateDocuementController=async(req:Request,res:Response,next:NextFunction)=>{
  const documentid=req.params.id;
  const body=req.body;
  const result=documentUpdate.safeParse(body);

  try{

  if(!result.success){
    throw new AppError("invalid inputs",400);
  }

  if(typeof documentid !=="string"){
    throw new AppError("token is missing",400);
  }

  const updateddata=await UpdateDocuementService(result.data,documentid);
   
  return res.status(200).json({
    success:true,
    message:"documents is updated successfully !",
    data:updateddata

  });
  
  }catch(error){

    next(error);
  }
}

export default UpdateDocuementController;