import { Router } from "express";
import CreateProfile from "../controllers/donor.create.profile.controller.js";
import UpdateDonorProfile from "../controllers/donor.update.profile.controller.js";
import DeleteDonorRecord from "../controllers/donor.delete.profile.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";

const router = Router();

router.post("/donor/profile/me",AuthorizedUser,CreateProfile);
router.patch("/donor/update",AuthorizedUser,UpdateDonorProfile); //you can change the donorId based on wether you want to take it form params or want to take it from token form authorization middleware 
router.delete("/donor/delete",AuthorizedUser,DeleteDonorRecord);

export default router;