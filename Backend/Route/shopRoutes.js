import express from "express";
import { shopController, getAllShops } from "../Controller/shopController.js";

const router = express.Router();

// NEW: fetch all shops
router.get("/shops", getAllShops);

// EXISTING: fetch items of a single shop
router.get("/shop/:id/items", shopController);

export default router;

