import type { Request,Response,NextFunction } from "express"
import prisma from "../../db.js";


export const AuthorizedUser=async(req:Request,res:Response,next:NextFunction)=>{

try{

        
    const user=req.User;

    if (!user || typeof user === "string") { //because it user should contain the object not string after jwt.verify
        return res.status(401).json({
            message: "Unauthorized user"
        });
    }

    const verify=await prisma.user.findUnique({
        where:{
            id:user?.id,
        }
    });


    if(verify?.userRole !== user?.userRole){
        return res.status(403).json({
            message:"access denied"
        });
    }


    res.status(200).json({
        message:"authorized user",
    })


  return next();

}catch(error){
    
    return res.status(500).json({
        message:"internal server error",
    });
}

}