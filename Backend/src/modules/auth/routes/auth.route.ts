import { Router } from "express";
import SignUpuser from "../controllers/auth.signup_controller.js";
import SigninUser from "../controllers/auth.signin_controller.js"
import ForgetController from "../controllers/auth.forgotpassword_controller.js";

const router=Router();

router.post("/register",SignUpuser);
router.post("/login",SigninUser);
router.post("/forgetPassword",ForgetController);

export default router;