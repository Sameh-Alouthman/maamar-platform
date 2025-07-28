import Property from "../Models/propertySchema.js";

// // جلب كل العقارات
// export const getAllProperties = async (req, res) => {
//   try {
//     const properties = await Property.find().populate("sellerId", "name phone");
//     res.status(200).json(properties);
//   } catch (err) {
//     res.status(500).json({ msg: "فشل في جلب العقارات", error: err.message });
//   }
// };

// // جلب عقارات حسب الفلترة (category و type)
// export const filterProperties = async (req, res) => {
//   try {
//     const { category, type } = req.query;
//     const filter = {};

//     if (category) filter.category = category;
//     if (type) filter.type = type;

//     const properties = await Property.find(filter).populate(
//       "sellerId",
//       "name phone"
//     );
//     res.status(200).json(properties);
//   } catch (err) {
//     res.status(500).json({ msg: "فشل في الفلترة", error: err.message });
//   }
// };

// // جلب عقار حسب ID
// export const getPropertyById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const property = await Property.findById(id).populate(
//       "sellerId",
//       "name phone"
//     );

//     if (!property) {
//       return res.status(404).json({ msg: "العقار غير موجود" });
//     }

//     res.status(200).json(property);
//   } catch (err) {
//     res.status(500).json({ msg: "فشل في جلب العقار", error: err.message });
//   }
// };

// // اضافة عقار من قبل الادمن
// export const createPropertyByAdmin = async (req, res) => {
//   try {
//     const newProperty = await Property.create(req.body);
//     res.status(201).json(newProperty);
//   } catch (err) {
//     res.status(400).json({ msg: "فشل في إضافة العقار", error: err.message });
//   }
// };

// // تعديل عقار (من قبل الادمن)
// export const updatePropertyByAdmin = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updated = await Property.findByIdAndUpdate(id, req.body, {
//       new: true,
//     });

//     if (!updated) {
//       return res.status(404).json({ msg: "العقار غير موجود" });
//     }

//     res.status(200).json(updated);
//   } catch (err) {
//     res.status(400).json({ msg: "فشل في التعديل", error: err.message });
//   }
// };

// // حذف عقار (من قبل الادمن)
// export const deletePropertyByAdmin = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deleted = await Property.findByIdAndDelete(id);

//     if (!deleted) {
//       return res.status(404).json({ msg: "العقار غير موجود" });
//     }

//     res.status(200).json({ msg: "تم حذف العقار بنجاح" });
//   } catch (err) {
//     res.status(500).json({ msg: "فشل في الحذف", error: err.message });
//   }
// };


// جلب كل العقارات مع الفلاتر
export const getAllProperties = async (req, res) => {
  try {
    const { category, type, status } = req.query;
    const filters = {};

    if (category) filters.category = category;
    if (type) filters.type = type;
    if (status) filters.status = status;

    const properties = await Property.find(filters).populate(
      "sellerId",
      "name phone"
    );
    res.json(properties);
  } catch (error) {
    res.status(500).json({ msg: "فشل في جلب العقارات", error: error.message });
  }
};

// جلب عقار محدد
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      "sellerId",
      "name phone"
    );
    if (!property) return res.status(404).json({ msg: "العقار غير موجود" });
    res.json(property);
  } catch (error) {
    res.status(500).json({ msg: "فشل في جلب العقار", error: error.message });
  }
};

// إضافة عقار من قبل الأدمن
export const createPropertyByAdmin = async (req, res) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ msg: "فشل في إضافة العقار", error: error.message });
  }
};

// تعديل عقار من قبل الأدمن
export const updatePropertyByAdmin = async (req, res) => {
  try {
    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ msg: "العقار غير موجود" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ msg: "فشل في تعديل العقار", error: error.message });
  }
};

// حذف عقار من قبل الأدمن
export const deletePropertyByAdmin = async (req, res) => {
  try {
    const deleted = await Property.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ msg: "العقار غير موجود" });
    res.json({ msg: "تم حذف العقار بنجاح" });
  } catch (error) {
    res.status(500).json({ msg: "فشل في حذف العقار", error: error.message });
  }
};
