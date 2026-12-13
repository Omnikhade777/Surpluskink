import type {Request,Response, NextFunction } from "express";
import AppError from "../../utils.js";
import CreateProfileService from "../services/donor.create.profile.service.js";
import { donorCreateObject } from "../Validate.donor.js";



const CreateProfile=async(req:Request,res:Response,next:NextFunction)=>{

try{
 
    const body=req.body;
    const userId=req.User?.id;
    const result=donorCreateObject.safeParse(body);
    
    if(!result.success || !userId){
      throw new AppError("invalid inputs",400);
    }
     
    

    const donor=await CreateProfileService(result.data,userId);


    if(!donor){
       throw new AppError("Failed to create Profile",500);
    }

    return res.status(200).json({
       success:true,
       message:"Profile is created Successfully !",
       donorId:donor.id
    });

   }catch(error){
    
    next(error);
   }
}

export default CreateProfile;