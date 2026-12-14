
import type { Request,Response,NextFunction } from "express";
import { VolunentersObject } from "../Validate.Volunenters.js";
import AppError from "../../utils.js";
import VolunentersService from "../services/Volunenters.create.service.js";

const VolunentersController=async(req:Request,res:Response,next:NextFunction)=>{
 const body=req.body;
 const userid=req.User?.id;
 const result=VolunentersObject.safeParse(body);

 try{

 if(!result.success || typeof userid!="string"){
    throw new AppError("invalid inputs",400);
 }

 const Volunentersdata=await VolunentersService(result.data,userid)
  
 return res.status(201).json({
    success:true,
    message:"volunenter data get created !",
    data:Volunentersdata
 })
  }catch(error){
    console.log(error)
    next(error)
  }
}

export default VolunentersController;


