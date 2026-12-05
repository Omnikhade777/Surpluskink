import { Router } from "express";
import CreateProfile from "../controllers/donor.create.profile.controller.js";
import UpdateDonorProfile from "../controllers/donor.update.profile.controller.js";

const router = Router();

router.post("/donor/profile/me",CreateProfile);
router.patch("/donor/update/me",UpdateDonorProfile);


export default router;