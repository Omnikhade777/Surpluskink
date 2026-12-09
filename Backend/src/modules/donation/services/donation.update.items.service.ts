import prisma from "../../../db.js";
import { updatedonationitemObject } from "../validate.donation.js";
import type {z} from "zod";

type updatedata=z.infer<typeof updatedonationitemObject>;

const UpdateDonationitemsService=async(data:updatedata,donationItemId:string)=>{

    const itemdata=Object.fromEntries(Object.entries(data).filter(([key,value])=> value!=undefined));
     console.log("from service file ",itemdata)
     
    const updatedata=await prisma.donationItems.update({
        where:{
            id:donationItemId
        },
        data:{
            ...itemdata
        }
    });

    return updatedata;
}
export default UpdateDonationitemsService;