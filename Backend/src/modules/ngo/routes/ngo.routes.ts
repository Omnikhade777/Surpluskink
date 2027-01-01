import { Router } from "express";
import CreateNgoController from "../controller/ngo.create.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import AllowRoles from "../../middlewares/allowUserRoles.middleware.js";
import GetNearDonations from "../controller/ngo.getdonations.controller.js";
import NgoGetDataController from "../controller/ngo.get.ngoprofiledata.controller.js";
import DeleteNgoProfileController from "../controller/ngo.delete.profile.controller.js";
import UpdateNgoProfile from "../controller/ngo.update.controller.js";
import ClaimDonationController from "../controller/ngo.claim.donation.controller.js";
import ClaimCancelDonationController from "../controller/ngo.claim.cancelled.controller.js";
import GetMyAllClaims from "../controller/ngo.myclaim.controller.js";
import GetNearByVolunentercontroller from "../controller/ngo.volunenter.get.controller.js";
import RequestVolunenterController from "../controller/ngo.requestVolunenter.controller.js";
import GetDeliveryOtpController from "../controller/ngo.GetDeliveryOtp.controller.js";

const router=Router();

// router.use(AuthorizedUser);
// router.use(AllowRoles("NGO"))
router.post("/create",CreateNgoController);
router.get("/profile/me",NgoGetDataController);
router.delete("/delete/profile/me",DeleteNgoProfileController);
router.get("/get-all-near/donations-to-ngo",GetNearDonations); //0.94 //2
router.patch("/data-ngo/update",UpdateNgoProfile);
router.post("/claim/donation/:id",ClaimDonationController)
router.patch("/claim/cancel/:claimid/:donationId",ClaimCancelDonationController);
router.get("/get-all/claims",GetMyAllClaims);
router.get("/get/volunenters/pickup-claim/:claimId",GetNearByVolunentercontroller);
router.post("/request/volunenter/:claimID/:volunteer_id",RequestVolunenterController);
router.get("/get/delivery-Otp/:claimId",GetDeliveryOtpController);





export default router;