import providerServiceSchema from "../Models/providerServiceSchema.js";
import ServiceRequest from "../Models/serviceRequestSchema.js";
import Service from "../Models/serviceSchema.js";
import mongoose from "mongoose";

export const createServiceRequest = async (req, res) => {
  try {
    const clientId = req.user._id;
    const { serviceId, description, location } = req.body;

    if (!clientId || !serviceId || !description || !location) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة." });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "نوع الخدمة غير موجود." });
    }

    // توليد ticketNumber عشوائي مكون من 6 أرقام
    const ticketNumber = Math.floor(100000 + Math.random() * 900000).toString();

    const newRequest = new ServiceRequest({
      clientId,
      serviceId,
      serviceType: service.serviceType,
      description,
      location,
      ticketNumber,
    });

    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (error) {
    res
      .status(500)
      .json({ message: "فشل في إنشاء طلب الخدمة.", error: error.message });
  }
};

// جلب كل الطلبات المعلقة
export const getPendingServiceRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find({ status: "pending" })
      .populate("clientId", "name email")
      .populate("serviceId", "serviceType")
      .populate("acceptedBy", "name email");
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "فشل في جلب الطلبات.", error });
  }
};

// قبول طلب خدمة
export const acceptServiceRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { providerId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "رقم الطلب غير صحيح." });
    }

    const request = await ServiceRequest.findById(id);

    if (!request) {
      return res.status(404).json({ message: "طلب الخدمة غير موجود." });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: "الطلب غير متاح للقبول." });
    }

    request.status = "accepted";
    // request.acceptedBy = providerId;
    request.acceptedBy = req.user._id;

    await request.save();
    res.json({ message: "تم قبول الطلب.", request });
  } catch (error) {
    res.status(500).json({ message: "فشل في قبول الطلب.", error });
  }
};

// // بدون فلترة
// export const getAllServiceRequests = async (req, res) => {
//   try {
//     const requests = await ServiceRequest.find()
//       .populate("clientId", "name email phone role")
//       .populate("acceptedBy", "name email phone role")
//       .populate("serviceId", "serviceType description")
//       .sort({ createdAt: -1 }); // الأحدث أولاً

//     res.status(200).json(requests);
//   } catch (err) {
//     res.status(500).json({ msg: "فشل في جلب الطلبات.", error: err.message });
//   }
// };

export const getAllServiceRequests = async (req, res) => {
  try {
    const { status, acceptedBy, fromDate, toDate, countOnly } = req.query;

    const filter = {};

    // فلترة بالحالة
    if (status) {
      if (!["pending", "accepted", "completed"].includes(status)) {
        return res.status(400).json({ msg: "قيمة الحالة غير صالحة." });
      }
      filter.status = status;
    }

    // فلترة حسب مزود الخدمة
    if (acceptedBy) {
      filter.acceptedBy = acceptedBy;
    }

    // فلترة بالتاريخ
    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) filter.createdAt.$lte = new Date(toDate);
    }

    // إرجاع عدد الطلبات فقط
    if (countOnly === "true") {
      const count = await ServiceRequest.countDocuments(filter);
      return res.json({ count });
    }

    // جلب الطلبات بالتفاصيل
    const requests = await ServiceRequest.find(filter)
      .populate("clientId", "name email phone role")
      .populate("acceptedBy", "name email phone role")
      .populate("serviceId", "serviceType description")
      .sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب الطلبات.", error: err.message });
  }
};

// عدلت على هي كلها
export const getMyMatchingPendingRequests = async (req, res) => {
  try {
    const providerId = req.user._id;

    const providerServices = await providerServiceSchema.find({ providerId }).select(
      "serviceId"
    );

    if (!providerServices.length) return res.status(200).json([]); // ما عنده خدمات مسجلة

    const serviceIds = providerServices.map((s) => s.serviceId);

    const matchingRequests = await ServiceRequest.find({
      status: "pending",
      serviceId: { $in: serviceIds },
    })
      .populate("clientId", "name phone email")
      .populate("serviceId", "serviceType description")
      .sort({ createdAt: -1 });

    res.status(200).json(matchingRequests);
  } catch (err) {
    res
      .status(500)
      .json({ msg: "فشل في جلب الطلبات الخاصة بك.", error: err.message });
  }
};


// إنهاء طلب الخدمة
export const completeServiceRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { finalPrice, providerNotes } = req.body;
    const providerId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "رقم الطلب غير صحيح." });
    }

    const request = await ServiceRequest.findById(id);

    if (!request) {
      return res.status(404).json({ message: "طلب الخدمة غير موجود." });
    }

    if (String(request.acceptedBy) !== String(providerId)) {
      return res.status(403).json({ message: "لا يمكنك تعديل هذا الطلب." });
    }
    if (request.status !== "accepted") {
      return res.status(400).json({ msg: "الطلب غير متاح للإتمام." });
    }

    request.status = "completed";
    request.finalPrice = finalPrice;
    request.providerNotes = providerNotes;
    await request.save();

    res.status(200).json({ msg: "تم إتمام الطلب بنجاح", request });
  } catch (err) {
    res.status(500).json({ msg: "فشل في إتمام الطلب.", error: err.message });
  }
};

// جلب الطلبات الخاصة بالزبون
export const getMyRequests = async (req, res) => {
  try {
    const clientId = req.user._id;
    const requests = await ServiceRequest.find({ clientId })
      .populate("serviceId", "serviceType description")
      .populate("acceptedBy", "name phone")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب الطلبات.", error: err.message });
  }
};

// تعديل الطلب من قبل الزبون
export const updateRequestByClient = async (req, res) => {
  try {
    const requestId = req.params.id;
    const clientId = req.user.id; // مفترض أن `authMiddleware` يحط المعرف هنا

    const request = await ServiceRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ msg: "الطلب غير موجود." });
    }

    // التأكد أن العميل هو صاحب الطلب
    if (request.clientId.toString() !== clientId) {
      return res.status(403).json({ msg: "ليس لديك صلاحية لتعديل هذا الطلب." });
    }

    // لا يُسمح بالتعديل إلا إذا كان الطلب قيد الانتظار
    if (request.status !== "pending") {
      return res
        .status(400)
        .json({ msg: "لا يمكن تعديل الطلب بعد قبوله أو إنهائه." });
    }

    // الحقول المسموح بتعديلها فقط
    const allowedUpdates = ["description", "location"];
    const updates = req.body;

    // التأكد من عدم محاولة تعديل حقول غير مسموح بها
    const invalidFields = Object.keys(updates).filter(
      (key) => !allowedUpdates.includes(key)
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        msg: `لا يمكن تعديل الحقول التالية: ${invalidFields.join(", ")}`,
      });
    }

    // تحديث الحقول المسموحة فقط
    allowedUpdates.forEach((field) => {
      if (updates[field] !== undefined) {
        request[field] = updates[field];
      }
    });

    await request.save();
    res.status(200).json({ msg: "تم تعديل الطلب بنجاح", request });
  } catch (err) {
    res
      .status(500)
      .json({ msg: "حدث خطأ أثناء تعديل الطلب", error: err.message });
  }
};

// حذف الطلب من قبل الزبون
export const deleteRequestByClient = async (req, res) => {
  try {
    const requestId = req.params.id;
    const clientId = req.user.id;

    const request = await ServiceRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ msg: "الطلب غير موجود." });
    }

    if (request.clientId.toString() !== clientId) {
      return res.status(403).json({ msg: "ليس لديك صلاحية لحذف هذا الطلب." });
    }

    if (request.status !== "pending") {
      return res
        .status(400)
        .json({ msg: "لا يمكن حذف الطلب بعد قبوله أو إنهائه." });
    }
    // بدلت هاد
    // await request.remove();

    // بهاد

    await ServiceRequest.deleteOne({ _id: requestId });

    res.status(200).json({ msg: "تم حذف الطلب بنجاح" });
  } catch (err) {
    res
      .status(500)
      .json({ msg: "حدث خطأ أثناء حذف الطلب", error: err.message });
  }
};

// رفض الطلب من قبل مقدم الخدمة
export const rejectRequestByProvider = async (req, res) => {
  const { id } = req.params;
  const providerId = req.user._id;

  try {
    const request = await ServiceRequest.findOne({ _id: id, providerId });

    if (!request)
      return res
        .status(404)
        .json({ error: "الطلب غير موجود أو لا تملك صلاحية رفضه" });

    if (request.status !== "accepted")
      return res.status(400).json({ error: "فقط الطلبات الجارية يمكن رفضها" });

    request.status = "pending";
    request.providerId = null;
    await request.save();

    res.json({ message: "تم رفض الطلب وإرجاعه إلى قائمة الانتظار", request });
  } catch (err) {
    res.status(500).json({ error: "حدث خطأ في الخادم" });
  }
};
