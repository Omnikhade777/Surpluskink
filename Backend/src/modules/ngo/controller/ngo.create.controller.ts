import type { NextFunction,Response,Request} from "express";
import { ngoObject } from "../validate.ngo.js";
import AppError from "../../utils.js";
import CreateNgoService from "../service/ngo.create.service.js";

const CreateNgoController=async(req:Request,res:Response,next:NextFunction)=>{
    
    const body=req.body;
    const userid=req.User?.id;
    const result=ngoObject.safeParse(body);
   
 try{
        
    if(!result.data || typeof userid != "string"){
        console.log(result.error?.issues)
        throw new AppError("invalid input values",400);
    }
    //  console.log(result.data)
    const createngo=await CreateNgoService(result.data,userid)
     
   return res.status(201).json({
    success:true,
    message:"ngo record is created successfully !",
    data:createngo
   });

   }catch(error){
    next(error);
   }
}

export default CreateNgoController;
