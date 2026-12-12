import prisma from "../../../db.js";

const DocumentVerifyService=async(userid:string)=>{

    const documents=await prisma.documents.findMany({
        where:{
            userId:userid
        }
    });

    return documents;
}
export default DocumentVerifyService;