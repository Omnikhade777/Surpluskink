import prisma from "../../../db.js";

const DeleteDonorService=async(donorId:string)=>{

  const donor=await prisma.donar.delete({
    where:{
        userId:donorId
    }
  });

  return donor;
}
export default DeleteDonorService;