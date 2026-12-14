import type { Request,Response,NextFunction } from "express";
import AppError from "../../utils.js";
import { CancelledClaimService } from "../service/ngo.cancelled.claim.service.js";
import { claimObject } from "../validate.ngo.js";


const ClaimCancelDonationController=async(req:Request,res:Response,next:NextFunction)=>{
   try{
        const claimId=req.params.claimid;
        const message=claimObject.safeParse(req.body);
        const userid=req.User?.id;
        const donationid=req.params.donationId;

        if(!message.success){
            throw new AppError("invalid message input",400)
        }

    if (typeof claimId !== "string" ||
         typeof userid !== "string" ||
         typeof donationid !== "string"){
          throw new AppError("Invalid input", 400);
      }
        

        const data=await CancelledClaimService(claimId,userid,donationid,message.data);

        return res.status(200).json({
            success:true,
            message:"claimed cancelled !",
            data:data
        });

      }catch(error){
         next(error);
    }
}

export default ClaimCancelDonationController;