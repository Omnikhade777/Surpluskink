import { UserRole } from "../../../generated/prisma/enums.js";
import type {Request,Response,NextFunction} from "express"
import AppError from "../utils.js";


const AllowRoles = (...roles: UserRole[]) => {

    return (req: Request, res: Response, next: NextFunction) => {
       
       console.log("Required role:", roles);
        console.log("Current user role:", req.User?.userRole);
        if (!req.User || !roles.includes(req.User.userRole)) {
            return next(new AppError("Access denied", 403));
        }
       
        return next();
    };
};

export default AllowRoles;

