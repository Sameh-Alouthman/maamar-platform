// server/routes/requestRoutes.js
import { Router } from "express";
import {
  createPropertyRequest,
  getMyRequests,
  getAllRequests,
  updateRequestStatus,
  createClientRequest,
  getAllClientRequests,
} from "../Controllers/propertyRequestController.js";

import { protect } from "../Middleware/auth.js";
import { adminOnly } from "../Middleware/adminMiddleware.js";

const router = Router();

// البائع ينشئ طلب
router.post("/", protect, createPropertyRequest);

// البائع يشوف طلباته
router.get("/my", protect, getMyRequests);

// الأدمن يشوف كل الطلبات
router.get("/", protect, adminOnly, getAllRequests);

// الأدمن يعدل حالة الطلب (قبول/رفض)
router.put("/:id/status", protect, adminOnly, updateRequestStatus);

// انشاء طلب الزبون لمعاينة العقار
router.post("/client-request", protect, createClientRequest);

// جلب كل طلبات العملاء (مثلاً للإدارة)
router.get("/client-requests", protect, adminOnly, getAllClientRequests);


export default router;
