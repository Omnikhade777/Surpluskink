import type { Request,Response,NextFunction } from "express"
import AppError from "../../utils.js";
import DeleteNgoProfileService from "../service/ngo.delete.profile.service.js";


const DeleteNgoProfileController=async(req:Request,res:Response,next:NextFunction)=>{
   
    const userId=req.User?.id;

    try{

    if(!userId){
        throw new AppError("Invalid token or userid is missing",400);
    }

    const isdelete=await DeleteNgoProfileService(userId);

    return res.status(200).json({
        success:true,
        message:"Record is deleted",
        profileid:isdelete.id
    });

  }catch(error){
    next(error);
 }
 
}

export default DeleteNgoProfileController;