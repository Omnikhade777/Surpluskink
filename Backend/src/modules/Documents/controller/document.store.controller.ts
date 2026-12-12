import type {Request,Response, NextFunction } from "express";
import AppError from "../../utils.js";
import { documentObject } from "../Validate.js";
import DocumentStoreService from "../services/document.store.service.js";

const DocumentStoreController=async(req:Request,res:Response,next:NextFunction)=>{
 
    const userid=req.User?.id
    const body=req.body;
    const result=documentObject.safeParse(body);

    try{

    if(!result.success){
        throw new AppError("invalid inputs",400);
    }

    if(typeof userid !== "string"){
        throw new AppError("userid is missing from token",400);
    }
    
    const document=await DocumentStoreService(result.data,userid)
   
    return res.status(201).json({
        success:true,
        message:"document get stored for user",
        userid:document.userId,
        documentId:document.id
    });
   
   }catch(error){

    next(error);
    
   }


}

export default DocumentStoreController;