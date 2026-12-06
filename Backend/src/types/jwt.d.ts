import type { JwtPayload } from "jsonwebtoken";
import type { UserRole } from "../../generated/prisma/enums.ts";

interface MyJwtPayload extends JwtPayload {
    id: string;
    userRole:UserRole;
}