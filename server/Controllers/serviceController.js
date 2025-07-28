import Service from "../Models/serviceSchema.js";

// إنشاء خدمة جديدة (Admin فقط)
export const createService = async (req, res) => {
  try {
    const { serviceType, description } = req.body;

    if (!serviceType || !description) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة." });
    }

    // التحقق من وجود الخدمة مسبقاً
    const existing = await Service.findOne({ serviceType });
    if (existing) {
      return res.status(400).json({ message: "نوع الخدمة موجود بالفعل." });
    }

    const service = new Service({ serviceType, description });
    await service.save();

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: "فشل في إنشاء الخدمة.", error });
  }
};

// جلب جميع الخدمات
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "فشل في جلب الخدمات.", error });
  }
};

// جلب خدمة واحدة
export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "الخدمة غير موجودة." });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: "فشل في جلب الخدمة.", error });
  }
};

// تعديل خدمة
export const updateService = async (req, res) => {
  try {
    const { serviceType, description } = req.body;

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { serviceType, description },
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ message: "الخدمة غير موجودة." });
    }

    res.json(service);
  } catch (error) {
    res.status(500).json({ message: "فشل في تعديل الخدمة.", error });
  }
};

// حذف خدمة
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "الخدمة غير موجودة." });
    }

    res.json({ message: "تم حذف الخدمة بنجاح." });
  } catch (error) {
    res.status(500).json({ message: "فشل في حذف الخدمة.", error });
  }
};
