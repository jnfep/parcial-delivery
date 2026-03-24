import express from "express";
import { getProductsByStore } from "./products.controller.js";

const router = express.Router();

router.get("/store/:storeId", getProductsByStore);

export default router;