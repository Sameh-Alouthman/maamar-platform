import express from "express";
import {
  acceptServiceRequest,
  completeServiceRequest,
  createServiceRequest,
  deleteRequestByClient,
  getAllServiceRequests,
  getMyMatchingPendingRequests,
  getMyRequests,
  getPendingServiceRequests,
  rejectRequestByProvider,
  updateRequestByClient,
} from "../Controllers/requestController.js";
import { protect } from "../Middleware/auth.js";
import { providerOnly } from "../Middleware/providerMiddleware.js";
import { adminOnly } from "../Middleware/adminMiddleware.js";
import { getMyAcceptedRequests, getProvidersByServiceId, registerProviderService } from "../Controllers/providerServiceContoller.js";

const router = express.Router();

// إنشاء طلب عقار
// router.post("/property", auth(["seller"]), );

// استعراض الطلبات المتاحة لمزودي الخدمة
// router.get("/service/available", auth(["serviceProvider"]));

// إنشاء طلب خدمة جديد
router.post("/", protect, createServiceRequest);

// جلب كل الطلبات المعلقة
router.get("/pending", protect, providerOnly, getPendingServiceRequests);

// قبول طلب خدمة (مزود الخدمة بيقبل الطلب)
router.put("/accept/:id", protect, providerOnly, acceptServiceRequest);

// إنهاء طلب خدمة (بعد ما يخلص المزود المهمة)
router.put("/complete/:id", protect, providerOnly, completeServiceRequest);

// جلب جميع الطلبات مع فلترة للادمن
router.get("/admin", protect, adminOnly, getAllServiceRequests);

// جلب الطلبات المتعلقة بخدمة معينة حسب id
router.get(
  "/provider/pending",
  protect,
  providerOnly,
  getMyMatchingPendingRequests
);


// provider
router.get("/providers/:serviceId", getProvidersByServiceId);

// تسجيل الخدمة وربطها مع مزود الخدمة
router.post("/add-provider-service", protect, registerProviderService); 

// عرض الطلبات الخاصة بمزود معين
router.get("/provider", protect, providerOnly, getMyAcceptedRequests);

// جلب طلبات المستخدم
router.get("/my-requests", protect, getMyRequests);

// تعديل طلب (الزبون فقط إذا الطلب pending)
router.put('/:id', protect, updateRequestByClient);

// حذف طلب (الزبون فقط إذا الطلب pending)
router.delete('/:id', protect, deleteRequestByClient);

// رفض طلب من قبل المقدم (إذا in-progress)
router.put('/:id/reject', protect, rejectRequestByProvider);

export default router;
