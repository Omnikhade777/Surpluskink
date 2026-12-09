import prisma from "../../../db.js";
import { donationItems } from "../validate.donation.js";
import type { z } from "zod";

type itemsdata=z.infer<typeof donationItems>;

const CreateItemService=async(data:itemsdata)=>{
     
    const donationItems=await prisma.donationItems.create({
         data:{
            ...data,
            description:data.description ??  null,
            imageUrl:data.imageUrl ??  null,
            donationId:data.donationId
         }
    });

    return donationItems;
}
export default CreateItemService;