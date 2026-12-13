import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import DocumenFetchService, { SetDocumenteVerificationService } from "../services/document.Operation.service.js";
import { documentVerify } from "../Validate.js";

const DocumenteFetchController=async(req:Request,res:Response,next:NextFunction)=>{

  const userId=req.User?.id;

  try{

        if(!userId){
            throw new AppError("invalid token",400);
          }

        const documentdata=await DocumenFetchService(userId);

        return res.status(200).json({
            message:"document fetched successfully",
            data:documentdata
        });

    }catch(error){

        next(error);
    
    }

}

export default DocumenteFetchController;




export const SetDocumenteVerificationController=async(req:Request,res:Response,next:NextFunction)=>{

  const documentid=req.params.id;

  const body=req.body;
  
  const result=documentVerify.safeParse(body);

  if(!result.data || typeof documentid!="string"){
    throw new AppError("invalid inputs",400);
 
  }

  try{

        const isSetStatus=await SetDocumenteVerificationService(result.data,documentid);

        return res.status(200).json({
            message:"Status changed successfully",
            data:isSetStatus
        });

    }catch(error){
        console.log(error)

        next(error);
    
    }

}















