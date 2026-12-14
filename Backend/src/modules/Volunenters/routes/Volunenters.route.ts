import { Router } from "express";
import VolunentersController from "../controller/Volunenters.create.controller.js";
import { AuthorizedUser } from "../../middlewares/authorization_middleware.js";
import DeleteVolunenterRecord from "../controller/Volunenter.delete.controller.js";
import FetchProfileInfo from "../controller/Volunenter.fetchprofile.controller.js";
import UpdateProfileVolunenter from "../controller/Volunenter.Update.controller.js";

const router=Router();

router.use(AuthorizedUser);
router.post("/creare/profile",VolunentersController);
router.delete("/delete/profile",DeleteVolunenterRecord);
router.get("/get-my/profile",FetchProfileInfo)
router.patch("/update/profile",UpdateProfileVolunenter)

export default router;

