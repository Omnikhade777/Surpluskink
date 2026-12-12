import { Router } from "express";
import DocumentStoreController from "../controller/document.store.controller.js";
import DocumentVerifyController from "../controller/document.Verify.controller.js";

const route=Router();

route.post("/get/user",DocumentStoreController);
route.get("/get/document/me",DocumentVerifyController)

export default route;