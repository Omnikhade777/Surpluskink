import { Router } from "express";
import DocumentStoreController from "../controller/document.store.controller.js";

const route=Router();

route.post("/get/user",DocumentStoreController)

export default route;