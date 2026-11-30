import { Router } from "express";
import SignUpuser from "../controllers/auth.signup_controller.js";
const router=Router();

router.post("/register",SignUpuser);


export default router;