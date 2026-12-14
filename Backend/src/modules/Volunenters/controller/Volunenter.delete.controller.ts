import type {Request,Response, NextFunction } from "express";
import AppError from "../../utils.js";
import DeleteVolunenterRecordService from "../services/Volunenter.delete.service.js";

const DeleteVolunenterRecord=async(req:Request,res:Response,next:NextFunction)=>{
   const userid=req.User?.id;

try{

   if(!userid){
    throw new AppError("token is missing",400);
   }

   const deletedata=await DeleteVolunenterRecordService(userid);

   return res.status(200).json({
    success:true,
    message:"record is deleted",
    recordid:deletedata.id
   });

}catch(error){
    next(error);
}
}

export default DeleteVolunenterRecord;