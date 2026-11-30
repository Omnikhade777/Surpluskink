 import z from "zod";
import { UserRole } from "../../../generated/prisma/enums.js";
 
 export const SignUpObjct=z.object({

   email:z.string().email(),
   name:z.string().min(2),
   Dob:z.string(),
   password:z.string().min(6),
   profilePhoto:z.string().optional(),
   phoneNumber:z.string().min(10).max(10),
   userRole: z.nativeEnum(UserRole),
});