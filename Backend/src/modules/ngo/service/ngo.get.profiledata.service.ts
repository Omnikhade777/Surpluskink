import prisma from "../../../db.js";

const NgoGetDataService=async(userId:string)=>{
    
    const data=await prisma.ngoOrganizations.findUnique({
        where:{
           userId:userId
        }
    });

    return data;
}

export default NgoGetDataService;
