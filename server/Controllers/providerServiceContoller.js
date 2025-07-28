import ProviderService from "../Models/providerServiceSchema.js";
import User from "../Models/userSchema.js";
import Service from "../Models/serviceSchema.js" 
// export const getProvidersByServiceId = async (req, res) => {
//   try {
//     const { serviceId } = req.params;

//     if (!serviceId || serviceId.length !== 24) {
//       return res.status(400).json({ msg: "معرّف الخدمة غير صالح." });
//     }

//     // جميع المزودين اللي عندهم هالخدمة
//     const providers = await ProviderService.find({ serviceId })
//       .populate("providerId", "name email phone")
//       .sort({ price: 1 }); // حسب السعر من الأرخص للأغلى

//     if (!providers.length) {
//       return res.status(404).json({ msg: "لا يوجد مزودين لهذه الخدمة." });
//     }

//     res.status(200).json(providers);
//   } catch (err) {
//     res
//       .status(500)
//       .json({ msg: "فشل في جلب مزودي الخدمة.", error: err.message });
//   }
// };


export const getProvidersByServiceId = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!serviceId || serviceId.length !== 24) {
      return res.status(400).json({ msg: "معرّف الخدمة غير صالح." });
    }

    // الحصول على العلاقات بين الخدمة والمزودين
    const providerLinks = await ProviderService.find({ serviceId });

    // استخراج معرفات المزودين
    const providerIds = providerLinks.map((link) => link.providerId);

    // جلب بيانات المزودين من جدول المستخدمين
    const providers = await User.find({ _id: { $in: providerIds } })
      .select("name email phone role") // عدّل الحقول التي تريد عرضها
      .lean();

    res.status(200).json(providers);
  } catch (err) {
    res
      .status(500)
      .json({ msg: "حدث خطأ أثناء جلب مزودي الخدمة", error: err.message });
  }
};

// عرض الطلبات الخاصة بمزود معين
import ServiceRequest from "../Models/serviceRequestSchema.js";
export const getMyAcceptedRequests = async (req, res) => {
  try {
    const providerId = req.user._id;
    const requests = await ServiceRequest.find({ acceptedBy: providerId })
      .populate("clientId", "name email phone")
      .populate("serviceId", "serviceType description")
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب الطلبات.", error: err.message });
  }
};
  

export const registerProviderService = async (req, res) => {
  try {
    const providerId = req.user.id; // من auth middleware
    const { serviceType, price, notes } = req.body;

    // التأكد أن المستخدم هو مزود خدمة
    const user = await User.findById(providerId);
    if (user.role !== "serviceProvider") {
      return res
        .status(403)
        .json({ msg: "فقط مزودي الخدمة يمكنهم تنفيذ هذا الإجراء." });
    }

    // البحث عن الخدمة المناسبة حسب النوع
    const service = await Service.findOne({ serviceType });

    if (!service) {
      return res.status(404).json({ msg: "نوع الخدمة غير موجود في النظام." });
    }

    // التحقق هل هذا المزود مسجل مسبقاً بهذه الخدمة
    const alreadyLinked = await ProviderService.findOne({
      providerId,
      serviceId: service._id,
    });

    if (alreadyLinked) {
      return res.status(400).json({ msg: "أنت مرتبط بهذه الخدمة مسبقاً." });
    }

    // إنشاء الربط
    const newProviderService = new ProviderService({
      providerId,
      serviceId: service._id,
      price,
      notes,
    });

    await newProviderService.save();

    res.status(201).json({
      msg: "تم ربط مزود الخدمة بنجاح",
      providerService: newProviderService,
    });
  } catch (err) {
    res.status(500).json({ msg: "حدث خطأ أثناء الربط", error: err.message });
  }
};


