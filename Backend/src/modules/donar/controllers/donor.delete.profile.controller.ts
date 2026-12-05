import type {Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import DeleteDonorService from "../services/donor.delete.profile.service.js";

const DeleteDonorRecord=async(req:Request,res:Response,next:NextFunction)=>{
    try{
     const donorId=req.params.donorId;

     if(!donorId || typeof donorId !=="string"){
        throw new AppError("provide donorId",400);
     }

     const Isdeleted=await DeleteDonorService(donorId);

     if(!Isdeleted){
        throw new AppError("failed to delete Profile !",500);
     }

     return res.status(200).json({
        success:true,
        message:"profile is deleted successfully !",
        donorId:Isdeleted.id
     })

   }catch(error){
    next(error)
   }

}

export default DeleteDonorRecord;