import type jwt from "jsonwebtoken";
import type { UserRole } from "../../generated/prisma/enums.ts";

declare global {
    namespace Express {
        interface Request {
            User?: {
                id:string,
                userRole:UserRole
            };
        }
    }
}

export {};