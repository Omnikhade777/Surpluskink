import prisma from "../../../db.js";
import AppError from "../../utils.js";

const GetMyAllClaimsService=async(userid:string)=>{
  
    const Ngodata=await prisma.ngoOrganizations.findUnique({
         where:{
            userId:userid
         }
    });
    
    if(!Ngodata){
        throw new AppError("Ngo data is missing",400)
    }

    const AllClaims=await prisma.claim.findMany({
        where:{
            ngoId:Ngodata.id
        }
    });

    return AllClaims;
}

export default GetMyAllClaimsService;