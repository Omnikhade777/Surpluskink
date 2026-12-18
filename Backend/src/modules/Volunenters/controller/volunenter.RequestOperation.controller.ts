import type { Request,Response} from "express";
import AppError from "../../utils.js";
import RequestOperationsService from "../services/volunenter.RequestOperation.service.js";

const RequestOperationsController=async(req:Request,res:Response)=>{
   
    const status=Number(req.query.status);
    const requestId=req.query.requestId;
    const userid=req.User?.id;

    if(typeof status !== "number"  || typeof requestId !=="string" ){
       
        throw new AppError("Invalid status or status is missing from API",401)
    }
    
    if(!userid){
        throw new AppError("userId is missing",400)
    }

    const Data=await RequestOperationsService(status,userid,requestId);


}

export default RequestOperationsController;