import { Router } from "express";
import CreateProfile from "../controllers/donor.create.profile.controller.js";
import UpdateDonorProfile from "../controllers/donor.update.profile.controller.js";
import DeleteDonorRecord from "../controllers/donor.delete.profile.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import AllowRoles from "../../middlewares/allowUserRoles.middleware.js";
import { GetDonations } from "../controllers/donor.donation.controller.js";
import PublishDonation from "../controllers/donor.donation.publish.controller.js";



const router = Router();
router.use(AuthorizedUser);
router.use(AllowRoles("DONOR"))
router.post("/donor/profile/me",CreateProfile);
router.patch("/donor/update",UpdateDonorProfile); //you can change the donorId based on wether you want to take it form params or want to take it from token form authorization middleware 
router.delete("/donor/delete",DeleteDonorRecord);
router.get("/donor/donations",GetDonations);
router.post("/donor/publish/donation",PublishDonation)

export default router;