import type { Request,Response, NextFunction } from "express";
import AppError from "../../utils.js";
import RequestVolunenterService from "../service/ngo.requestVolunenter.service.js";



const RequestVolunenterController=async(req:Request,res:Response,next:NextFunction)=>{
 
    const claimID=req.params.claimID;
    const volunentersdata=req.body;

    if(!claimID || typeof claimID != "string"){
        throw new AppError("ClaimID is not provided for volunenter request",400);
    }

    if(!volunentersdata){
        throw new AppError("VolunenterID is not provided",400);
    }

    try{

    const IsRequested=await RequestVolunenterService(claimID,volunentersdata);
    
    return res.status(201).json({
        success:true,
        message:"request sended !",
        data:IsRequested.count
    })
    }catch(error){

        next(error);
    }
    

}

export default RequestVolunenterController;