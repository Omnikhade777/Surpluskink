import { Router } from "express";
import CreatDonationController from "../controllers/donation.create.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import AllowRoles from "../../middlewares/allowUserRoles.middleware.js";
import UpdateDonationController from "../controllers/donation.update.controller.js";

const router=Router();

router.use(AuthorizedUser);
router.use(AllowRoles("DONOR"));
router.post("/create-donation",CreatDonationController);
router.patch("/update-donation/:donationId",UpdateDonationController);

export default router;