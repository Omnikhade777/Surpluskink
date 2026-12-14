import prisma from "../../../db.js";

const DeleteVolunenterRecordService=async(userid:string)=>{
   
   return await prisma.volunenters.delete({
        where:{
            userId:userid
        }
    });

}

export default DeleteVolunenterRecordService;