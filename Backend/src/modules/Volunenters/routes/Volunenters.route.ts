import { Router } from "express";
import VolunentersController from "../controller/Volunenters.create.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import DeleteVolunenterRecord from "../controller/Volunenter.delete.controller.js";
import FetchProfileInfo from "../controller/Volunenter.fetchprofile.controller.js";
import UpdateProfileVolunenter from "../controller/Volunenter.Update.controller.js";
import RequestOperationsController from "../controller/volunenter.RequestOperation.controller.js";
import GetAllRequstForPickupControllers from "../controller/Volunenter.getallRequestController.js";
import VerifyPickUpOtpController from "../controller/Volunenter.VerifyPickUpOtp.controller.js";
import VerifyDeliveryOtpController from "../controller/Volunenter.VerifyDeliveryOtp.controller.js";

const router=Router();

// router.use(AuthorizedUser);
router.post("/creare/profile",VolunentersController);
router.delete("/delete/profile",DeleteVolunenterRecord);
router.get("/get-my/profile",FetchProfileInfo)
router.patch("/update/profile",UpdateProfileVolunenter);
router.get("/all/Pickup/Requests",GetAllRequstForPickupControllers);
router.patch("/request/operation/:volunenterReachingTimeTodonation",RequestOperationsController);
router.post("/verify/pickupOtp/:pickupId",VerifyPickUpOtpController);
router.post("/verify/deliveryOtp/:pickupId",VerifyDeliveryOtpController)

export default router;

