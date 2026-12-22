import prisma from "../../../db.js";

const DeleteDonationService=async(id:string)=>{

     await prisma.donation.delete({
        where:{
            id:id
        }
     });

     
}
export default DeleteDonationService;