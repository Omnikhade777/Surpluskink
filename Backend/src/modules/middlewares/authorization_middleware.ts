import type { Request,Response,NextFunction } from "express"
import prisma from "../../db.js";
import AppError from "../utils.js";


export const AuthorizedUser=async(req:Request,res:Response,next:NextFunction)=>{

try{

        
    const user=req.User;
    
    console.log(user?.id)
    console.log(user?.userRole)

    if (!user || typeof user === "string") { //because ,user should contain the object not string after jwt.verify
        throw new AppError("unauthorized user",401);
    }

    const verify=await prisma.user.findUnique({
        where:{
            id:user?.id,
        }
    });



    if(verify?.userRole !== user?.userRole){
  
        throw new AppError("access denied",403)
    }

console.log("Authenticated user:", req.User);

  return next();

}catch(error){
    
   next(error)
}

}