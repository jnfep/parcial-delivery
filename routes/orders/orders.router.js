import express from "express";
import { createNewOrder } from "./orders.controller.js";

const router = express.Router();

router.post("/", createNewOrder);

export default router;