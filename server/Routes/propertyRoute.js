import express from "express";
import { createPropertyByAdmin, deletePropertyByAdmin, getAllProperties, getPropertyById, updatePropertyByAdmin } from "../Controllers/propertyController.js";
import { adminOnly } from "../Middleware/adminMiddleware.js";
import { protect } from "../Middleware/auth.js";

const router = express.Router();

// جلب كل العقارات مع الفلاتر
router.get("/", getAllProperties);

// جلب عقار بواسطة id
router.get("/:id", getPropertyById);

// إضافة عقار من قبل الأدمن
router.post("/", protect, adminOnly, createPropertyByAdmin);

// تعديل عقار من قبل الأدمن
router.put("/:id", protect, adminOnly, updatePropertyByAdmin);

// حذف عقار من قبل الأدمن
router.delete("/:id", protect, adminOnly, deletePropertyByAdmin);

export default router;
