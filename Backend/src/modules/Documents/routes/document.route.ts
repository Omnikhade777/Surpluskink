import { Router } from "express";
import DocumentStoreController from "../controller/document.store.controller.js";
import DocumenteFetchController, { SetDocumenteVerificationController } from "../controller/document.Operation.controller.js";

const route=Router();

route.post("/store/user",DocumentStoreController);
route.get("/get/document/me",DocumenteFetchController);
route.post("/verify/document",SetDocumenteVerificationController)

export default route;