import { Router } from "express";
import SignUpuser from "../controllers/auth.signup_controller.js";
import SigninUser from "../controllers/auth.signin_controller.js"
import ForgetController from "../controllers/auth.forgotpassword_controller.js";
import VerifyOtpController from "../controllers/auth.verify-reset-otp.controller.js";
import ResetPasswordController from "../controllers/auth.resetPassword.controller.js";


const router=Router();

router.post("/register",SignUpuser);
router.post("/login",SigninUser);
router.post("/forgetPassword",ForgetController);
router.post("/verify-reset-otp",VerifyOtpController)
router.patch("/reset-password",ResetPasswordController);



export default router;