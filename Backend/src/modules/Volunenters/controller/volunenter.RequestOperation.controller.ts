import type { Request,Response} from "express";
import AppError from "../../utils.js";
import RequestOperationsService from "../services/volunenter.RequestOperation.service.js";
import { success } from "zod";

const RequestOperationsController=async(req:Request,res:Response)=>{
   
    const status=Number(req.query.status);
    const requestId=req.query.requestId;
    const userid=req.User?.id;

    if(typeof requestId !=="string" ){
       
        throw new AppError("Invalid requestid or requestid is missing from API",401);

    }
    
    if(status !==0 && status !==1){

         throw new AppError("invalid request operation",400);

    }

    if(!userid){

        throw new AppError("userId is missing , Invalid user",400);

    }

    const Data=await RequestOperationsService(status,userid,requestId);
    
    return res.status(200).json({
        success:true,
        message:"operation done successfully",
        data:Data
    })

}

export default RequestOperationsController;