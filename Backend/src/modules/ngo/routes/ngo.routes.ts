import { Router } from "express";
import CreateNgoController from "../controller/ngo.create.controller.js";
const router=Router();

router.post("/create/ngo",CreateNgoController)
export default router;