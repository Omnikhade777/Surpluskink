import prisma from "../../../db.js";
import AppError from "../../utils.js";

const GetAllRequstForPickupService=async(userId:string)=>{

    const getdata=await prisma.volunenters.findUnique({
        where:{
            userId:userId
        }
    });

    if(!getdata){
        throw new AppError("voluenter record is missing",404);
    }
    

    const VolunenterRequest=await prisma.volunenterOffer.findMany({
        where:{
            volunteer_id:getdata.id
        }
    });


    return VolunenterRequest;

}

export default GetAllRequstForPickupService;