import { Router } from "express";
import CreatDonationController from "../controllers/donation.create.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import AllowRoles from "../../middlewares/allowUserRoles.middleware.js";
import UpdateDonationController from "../controllers/donation.update.controller.js";
import { DonationDeleteController } from "../controllers/donation.delete.controller.js";
import CreateDonationitems from "../controllers/donation.create.items.controller.js";
import UpdateItemsController from "../controllers/donation.update.items.controller.js";
import DeleteitemsController from "../controllers/donation.delete.items.controller.js";
import PublishDonationConttroller from "../controllers/donor.donation.publish.controller.js";
import ClaimRequestForDonation from "../controllers/donation.claimRequest.controller.js";
import ApproveClaimController from "../controllers/donation.Approve.claim.controller.js";
import GetPickUpOtpController from "../controllers/donation.VerifypickupOtp.controller.js";

const router=Router();

// router.use(AuthorizedUser);
// router.use(AllowRoles("DONOR"));
router.post("/create-donation",CreatDonationController);
router.patch("/update-donation/:donationId",UpdateDonationController);
router.delete("/delete-donation/:donationId",DonationDeleteController);
router.post("/create/items",CreateDonationitems);
router.patch("/update/items/:Id",UpdateItemsController);
router.delete("/delete/items/:Id",DeleteitemsController);
router.patch("/donor/publish/donation/:donationId",PublishDonationConttroller)
router.get("/claims/for-donation/:donationId",ClaimRequestForDonation);
router.patch("/claim/approve/:ngoId/:donationId/:claimId/:estimatedTimeToReachNgo",ApproveClaimController);
router.get("/pickup/otp/:donationId",GetPickUpOtpController)

export default router;