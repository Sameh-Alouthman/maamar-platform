import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export function ServicePopup({ serviceType, serviceKind, show, onClose }) {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [write, setwrite] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const translateServiceType = (type) => {
    const translations = {
      painting: "دهان",
      metalwork: "الحدادة",
      carpentry: "النجارة",
      plumbing: "التمديدات الصحية",
      electricity: "الكهرباء",
      cleaning: "تنظيف",
      other: "خدمات أخرى",
    };
    return translations[type] || "خدمة غير معروفة";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setwrite(true);
      return;
    }

    if (!description.trim() || !location.trim()) {
      toast.error("يرجى تعبئة جميع الحقول قبل الإرسال.");
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5300/requests",
        {
          serviceId: serviceKind,
          description,
          location,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ طلب الخدمة أرسل بنجاح:", data);
      toast.success("تم إرسال الطلب بنجاح ✅");
      onClose(); // إغلاق البوب أب
    } catch (error) {
      console.error(
        "❌ خطأ في إرسال الطلب:",
        error.response?.data || error.message
      );
      toast.error(error.response?.data?.msg || "حدث خطأ أثناء إرسال الطلب.");
    }
  };

  if (!show) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black/30 flex items-center justify-center z-50">
      <div
        className="bg-white p-8 rounded-xl shadow-xl w-[95%] max-w-md transition-all duration-300"
        dir="rtl"
      >
        <h2 className="text-lg font-bold mb-4">
          نوع الخدمة: {translateServiceType(serviceType)}
        </h2>

        {write && (
          <p className="mb-4 text-red-600 font-medium">
            يجب عليك تسجيل الدخول أولًا لإرسال الطلب.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-gray-700">الموقع</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="أدخل موقعك"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm text-gray-700">
              المشكلة التي تواجهك
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border h-30 border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="وصف المشكلة"
            />
          </div>  
          <div className="flex justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-gray-200 text-gray-800 hover:bg-gray-300 py-2 rounded-lg transition"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white hover:bg-blue-700 py-2 rounded-lg transition"
            >
              إرسال
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
