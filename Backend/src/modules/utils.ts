import jwt from "jsonwebtoken";
import "dotenv/config"

class AppError extends Error{
    statuscode:number;
    constructor(message:string,statucode:number){
        super(message);
        this.statuscode=statucode;
    }
}

export default AppError;



interface userdata{
    id:string,
    role:string
}
export function createtoken(data:userdata):string{
 const token=jwt.sign({id:data.id,Userrole:data.role},process.env.JWT_SECREATE!);
 return token;
}