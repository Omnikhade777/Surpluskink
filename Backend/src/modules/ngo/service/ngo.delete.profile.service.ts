import prisma from "../../../db.js";

const DeleteNgoProfileService=async(userid:string)=>{
    
   const ngodata= prisma.ngoOrganizations.delete({
        where:{
            userId:userid
        }
    });

    return ngodata;
}

export default DeleteNgoProfileService;