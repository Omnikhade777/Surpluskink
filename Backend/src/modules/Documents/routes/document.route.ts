import { Router } from "express";
import DocumentStoreController from "../controller/document.store.controller.js";
import DocumenteFetchController, { SetDocumenteVerificationController } from "../controller/document.Operation.controller.js";
import UpdateDocuementController from "../controller/document.update.controllet.js";

const route=Router();

route.post("/store/user",DocumentStoreController);
route.get("/get/document/me",DocumenteFetchController);
route.post("/verify/document/:id",SetDocumenteVerificationController)
route.patch("/update/document/:id",UpdateDocuementController)

export default route;