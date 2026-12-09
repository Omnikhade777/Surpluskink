import { Router } from "express";
import CreatDonationController from "../controllers/donation.create.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import AllowRoles from "../../middlewares/allowUserRoles.middleware.js";
import UpdateDonationController from "../controllers/donation.update.controller.js";
import { DonationDeleteController } from "../controllers/donation.delete.controller.js";
import CreateDonationitems from "../controllers/donation.create.items.controller.js";
import UpdateItemsController from "../controllers/donation.update.items.controller.js";
import DeleteitemsController from "../controllers/donation.delete.items.controller.js";

const router=Router();

router.use(AuthorizedUser);
router.use(AllowRoles("DONOR"));
router.post("/create-donation",CreatDonationController);
router.patch("/update-donation/:donationId",UpdateDonationController);
router.delete("/delete-donation/:donationId",DonationDeleteController);
router.post("/donation/create/items/:donationId",CreateDonationitems);
router.patch("/donation/update/items/:Id",UpdateItemsController);
router.patch("/donation/delete/items/:Id",DeleteitemsController);


export default router;