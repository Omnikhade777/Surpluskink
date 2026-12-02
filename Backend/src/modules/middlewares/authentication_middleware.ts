import type{Request,Response,NextFunction} from "express"
import jwt from "jsonwebtoken";
import "dotenv/config";

export const AuthenticateUser=async(req:Request,res:Response,next:NextFunction)=>{
 
 try{

 const token:string=await req.cookies.token;
 console.log("token",token)
 if(!token){
    return res.status(401).json({
        message:"token is missing"
    });
 }

 const User=jwt.verify(token,process.env.JWT_SECREATE!);
 
 req.User=User;

 return next();

}catch(error){

  return res.status(500).json({
    message:"internal server error"
  });

}
}
