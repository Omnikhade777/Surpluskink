import type {Request,Response, NextFunction } from "express";
import AppError from "../../utils.js";
import { DeleteitemsService } from "../services/donation.delete.item.service.js";


const DeleteitemsController=async(req:Request,res:Response,next:NextFunction)=>{
     
    const itemId=req.params.Id;
 
try{

     if(typeof itemId !== "string"){
        throw new AppError("invalid inputs",400);
     }

     const isdeleteItems=await DeleteitemsService(itemId);

     return res.status(200).json({
        success:true,
        message:"item record is deleted Successfully !",
        ItemId:isdeleteItems.id
     });

    }catch(error){
        next(error);
    }
}

export default DeleteitemsController;