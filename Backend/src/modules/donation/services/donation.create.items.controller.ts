import prisma from "../../../db.js";
import { donationItems } from "../validate.donation.js";
import type { z } from "zod";

type itemsdata=z.infer<typeof donationItems>;

const CreateItemService=async(data:itemsdata,donationId:string)=>{
     
    const donationItems=await prisma.donationItems.create({
         data:{
            ...data,
            description:data.description ??  null,
            imageUrl:data.imageUrl ??  null,
            donationId:donationId
         }
    });

    return donationItems;
}
export default CreateItemService;