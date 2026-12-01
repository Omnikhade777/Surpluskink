import type jwt from "jsonwebtoken";

declare global {
    namespace Express {
        interface Request {
            User?: string | jwt.JwtPayload;
        }
    }
}

export {};