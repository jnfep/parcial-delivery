import express from "express";
import { listAvailableOrders, acceptDeliveryOrder } from "./delivery.controller.js";

const router = express.Router();

router.get("/", listAvailableOrders);
router.put("/accept", acceptDeliveryOrder);

export default router;