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



interface userid{
    id:string
}
export async function createtoken(data:userid):Promise<String>{
 const token=jwt.sign({id:data.id},process.env.JWT_SECREATE!);
 return token;
}