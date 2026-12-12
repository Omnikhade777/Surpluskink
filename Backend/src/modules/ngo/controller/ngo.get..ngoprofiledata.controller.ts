import type {Request,Response,NextFunction} from "express";
import AppError from "../../utils.js";
import NgoGetDataService from "../service/ngo.get.profiledata.service.js";


const NgoGetDataController=async(req:Request,res:Response,next:NextFunction)=>{
   const userId=req.User?.id;
   
   try{

   if(!userId){
    throw new AppError("Invalid token or userid is missing",400);
   }

   const ngodata=await NgoGetDataService(userId);

   return res.status(200).json({
    success:true,
    message:"data fetched successfully !",
    data:ngodata ? ngodata :[]
   });

}catch(error){
    next(error);
}

}
export default NgoGetDataController;