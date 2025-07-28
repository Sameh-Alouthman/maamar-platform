import express from "express";
import { createService, deleteService, getAllServices, getServiceById, updateService } from "../Controllers/serviceController.js";
import { protect } from "../Middleware/auth.js";
import { adminOnly } from "../Middleware/adminMiddleware.js";


const router = express.Router();

router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.post("/", protect, adminOnly, createService);
router.put("/:id", protect, adminOnly, updateService);
router.delete("/:id", protect, adminOnly, deleteService);


export default router;
