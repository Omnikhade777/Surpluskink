import type { OtpObject } from "../Validate.Volunenters.js";
import type {z} from "zod";

type deliveryotp=z.infer<typeof OtpObject>

const VerifyDeliveryOtpService=async(pickupid:string,volunenteerId:string,otp:deliveryotp)=>{

    
}

export default VerifyDeliveryOtpService;