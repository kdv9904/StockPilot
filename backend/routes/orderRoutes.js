import express from "express";
import { createOrder, getOrders } from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);   // POST /api/orders
router.get("/", getOrders);      // GET  /api/orders

export default router;
