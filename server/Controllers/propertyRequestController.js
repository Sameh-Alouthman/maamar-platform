import Property from "../Models/propertySchema.js";
import PropertyRequest from "../Models/propertyRequestSchema.js";
import ClientRequest from "../Models/clientPropertyRequestSchema.js";
import crypto from "crypto";

// توليد رقم تذكرة فريد
const generateTicketNumber = () =>
  crypto.randomBytes(4).toString("hex").toUpperCase();

// ✅ إنشاء طلب جديد من قبل البائع
export const createPropertyRequest = async (req, res) => {
  try {
    const { requestType, propertyId, details } = req.body;

    if (!requestType || !details)
      return res.status(400).json({ msg: "البيانات ناقصة" });

    if (requestType !== "create" && !propertyId)
      return res.status(400).json({ msg: "يجب تحديد العقار للتعديل أو الحذف" });

    const ticketNumber = generateTicketNumber();

    const request = await PropertyRequest.create({
      sellerId: req.user._id,
      requestType,
      propertyId,
      details,
      ticketNumber,
    });

    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ msg: "فشل إنشاء الطلب", error: err.message });
  }
};

// 👤 البائع يشاهد طلباته الخاصة
export const getMyRequests = async (req, res) => {
  try {
    const requests = await PropertyRequest.find({ sellerId: req.user._id })
      .populate("propertyId", "title price location status")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب الطلبات", error: err.message });
  }
};

// 🛡️ الأدمن يشاهد كل الطلبات
export const getAllRequests = async (req, res) => {
  try {
    const requests = await PropertyRequest.find()
      .populate("sellerId", "name email phone")
      .populate("propertyId", "title status")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب الطلبات", error: err.message });
  }
};

// ✍️ تعديل حالة الطلب من قبل الأدمن
export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    const request = await PropertyRequest.findById(id);
    if (!request) return res.status(404).json({ msg: "الطلب غير موجود" });

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ msg: "حالة غير صالحة" });
    }

    request.status = status;

    // 🏗️ الموافقة على طلب "create"
    if (status === "approved" && request.requestType === "create") {
      const { title, price, location, category, type } = request.details;
      if (!title || !price || !location || !category || !type) {
        return res
          .status(400)
          .json({ msg: "تفاصيل العقار ناقصة ولا يمكن إنشاؤه" });
      }

      const createdProperty = await Property.create({
        ...request.details,
        sellerId: request.sellerId,
        status: "approved",
      });

      request.propertyId = createdProperty._id;
    }

    // ✏️ الموافقة على طلب "update"
    else if (status === "approved" && request.requestType === "update") {
      await Property.findByIdAndUpdate(request.propertyId, request.details);
    }

    // 🗑️ الموافقة على طلب "delete"
    else if (status === "approved" && request.requestType === "delete") {
      await Property.findByIdAndDelete(request.propertyId);
    }

    await request.save();
    res.json({ msg: "تم تحديث حالة الطلب", request });
  } catch (err) {
    res.status(500).json({ msg: "فشل تحديث حالة الطلب", error: err.message });
  }
};

// 👨‍👩‍👧‍👦 إرسال طلب معاينة من زبون
export const createClientRequest = async (req, res) => {
  try {
    const { propertyId, message } = req.body;

    if (!propertyId) {
      return res.status(400).json({ success: false, msg: "معرف العقار مفقود" });
    }

    const newRequest = new ClientRequest({
      clientId: req.user._id,
      propertyId,
      message: message || "أنا مهتم بهذا العقار. الرجاء التواصل معي.",
    });

    await newRequest.save();
    res.status(201).json({ success: true, msg: "تم إرسال الطلب بنجاح" });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: "فشل إرسال الطلب",
      error: err.message,
    });
  }
};

// جلب كل طلبات العملاء (مثلاً للإدارة)
export const getAllClientRequests = async (req, res) => {
  try {
    const requests = await ClientRequest.find()
      .populate("clientId", "name email phone") // جلب بيانات العميل الأساسية
      .populate("propertyId", "title location price"); // جلب بيانات العقار الأساسية

    console.log(requests)
    res.json(requests);
  } catch (error) {
    res.status(500).json({ msg: "خطأ في جلب طلبات العملاء", error: error.message });
  }
};
