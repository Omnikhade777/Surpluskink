import type{Request,Response,NextFunction} from "express"
import jwt from "jsonwebtoken";
import "dotenv/config";
import AppError from "../utils.js";
import type { MyJwtPayload } from "../../types/jwt.js";

export const AuthenticateUser=async(req:Request,res:Response,next:NextFunction)=>{
 
 try{

 const token:string= req.cookies.token;

 if(!token){
   throw new AppError("token is missing",401)
 }

 const User=jwt.verify(token,process.env.JWT_SECREATE!) as MyJwtPayload;
 
 if(!User){
  throw new AppError("invalid jwt",400);
 }

console.log("Decoded JWT:",User );
 
 req.User={
    id:User.id,
    userRole:User.userRole
 };



 return next();

}catch(error){

  next(error);

}
}
