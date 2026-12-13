import prisma from "../../../db.js"
import type { DonationStatus } from "../../../../generated/prisma/enums.js";
import type { Prisma } from "../../../../generated/prisma/client.js";


interface filterdata{
 sort?:string | undefined,
 status?:string | undefined
}
export const GetDonationsService=async(id:string,filter:filterdata)=>{
      
    const WhereCondition:Prisma.DonationWhereInput={};

    if(filter.status){
        WhereCondition.status=filter.status as DonationStatus;
    }

    const donationdata=await prisma.donar.findUnique({
        where:{
            userId:id
        },
        include:{
            donation:{
                where:WhereCondition,
                orderBy:{
                    createdAt:filter.sort==="old" ? "asc":"desc"
                },
                include:{
                    donationitems:true
                }
            },
            _count:{
                select:{
                    donation:true
                }
            }
        }
    });
    
    
    return {
       donationdata:donationdata?.donation,
       totaldonationcount:donationdata?._count.donation
    };
   
}
