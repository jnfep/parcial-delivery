import express from "express";
import { createNewOrder, listOrders, listOrdersByUser } from "./orders.controller.js";

const router = express.Router();

router.post("/", createNewOrder);
router.get("/", listOrders);
router.get("/user/:userId", listOrdersByUser);

export default router;