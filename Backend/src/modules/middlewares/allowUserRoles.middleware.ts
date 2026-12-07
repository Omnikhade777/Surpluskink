import { UserRole } from "../../../generated/prisma/enums.js";
import type {Request,Response,NextFunction} from "express"
import AppError from "../utils.js";


const AllowRoles = (...roles: UserRole[]) => {

    return (req: Request, res: Response, next: NextFunction) => {
        
        if (!req.User || !roles.includes(req.User.userRole)) {
            return next(new AppError("Access denied", 403));
        }
    
        return next();
    };
};

export default AllowRoles;

