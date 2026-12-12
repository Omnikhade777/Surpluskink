import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";

import DocumentVerifyService from "../services/document.Verify.service.js";

const DocumentVerifyController=async(req:Request,res:Response,next:NextFunction)=>{
  const userId=req.User?.id;

  try{

        if(!userId){
            throw new AppError("invalid token",400);
          }

        const documentdata=await DocumentVerifyService(userId);

        return res.status(200).json({
            message:"document fetched successfully"
        });
        
    }catch(error){

        next(error);
    
    }

}

export default DocumentVerifyController;