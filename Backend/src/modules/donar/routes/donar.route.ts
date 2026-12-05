import { Router } from "express";
import CreateProfile from "../controllers/donor.create.profile.controller.js";
import UpdateDonorProfile from "../controllers/donor.update.profile.controller.js";

const router = Router();

router.post("/donor/profile/me",CreateProfile);
router.patch("/donor/update/:donorId",UpdateDonorProfile); //you can change the donorId based on wether you want to take it form params or want to take it from token form authorization middleware 


export default router;