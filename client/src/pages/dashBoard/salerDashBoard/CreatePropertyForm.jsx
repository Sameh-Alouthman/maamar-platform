import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const CreatePropertyForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    type: "",
    category: "",
    details: {
      area: "",
      rooms: "",
      bathrooms: "",
      furnished: false,
      amenities: [],
      additional: [],
      age: "",
      directions: "",
      floor: "",
    },
  });

  const [amenityInput, setAmenityInput] = useState("");
  const [additionalInput, setAdditionalInput] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (
      ["area", "rooms", "bathrooms", "age", "directions", "floor"].includes(
        name
      )
    ) {
      setFormData((prev) => ({
        ...prev,
        details: { ...prev.details, [name]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const addAmenity = () => {
    if (amenityInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        details: {
          ...prev.details,
          amenities: [...prev.details.amenities, amenityInput.trim()],
        },
      }));
      setAmenityInput("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, price, location, type, category } = formData;
    if (!title || !price || !location || !type || !category) {
     toast.error("❗ يرجى ملء جميع الحقول الأساسية قبل إرسال الطلب.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        requestType: "create",
        details: formData,
      };

      const { data } = await axios.post(
        "http://localhost:5300/property/requests",
        payload,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success(`✅ تم إرسال الطلب بنجاح - رقم التذكرة: ${data.ticketNumber}`);
      if (onClose) onClose();
      navigate("/salesDashPage");
    } catch (err) {
      console.error(
        "❌ فشل في إرسال الطلب:",
        err.response?.data?.msg || err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8 mt-10"
    >
      <h2 className="text-3xl font-bold text-center text-blue-800 mb-8">
        🏠 إنشاء عقار جديد
      </h2>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* الحقول الأساسية */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            المعلومات الأساسية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="title"
              placeholder="عنوان العقار"
              value={formData.title}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />
            <input
              type="text"
              name="location"
              placeholder="الموقع"
              value={formData.location}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />
            <input
              type="number"
              name="price"
              placeholder="السعر"
              value={formData.price}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            />
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            >
              <option value="">اختر نوع العرض</option>
              <option value="sale">بيع</option>
              <option value="rent">إيجار</option>
            </select>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border p-3 rounded w-full"
              required
            >
              <option value="">اختر نوع العقار</option>
              <option value="apartment">شقة</option>
              <option value="villa">فيلا</option>
              <option value="commercial">تجاري</option>
              <option value="land">أرض</option>
            </select>
            <textarea
              name="description"
              rows={3}
              placeholder="الوصف"
              value={formData.description}
              onChange={handleChange}
              className="border p-3 rounded w-full col-span-1 md:col-span-2"
              required
            />
          </div>
        </div>

        {/* التفاصيل الإضافية */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            تفاصيل العقار
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="number"
              name="area"
              placeholder="المساحة (م²)"
              value={formData.details.area}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              type="number"
              name="rooms"
              placeholder="عدد الغرف"
              value={formData.details.rooms}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              type="number"
              name="bathrooms"
              placeholder="عدد الحمامات"
              value={formData.details.bathrooms}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              type="text"
              name="floor"
              placeholder="الطابق"
              value={formData.details.floor}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              type="number"
              name="age"
              placeholder="عمر العقار"
              value={formData.details.age}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
            <input
              type="text"
              name="directions"
              placeholder="اتجاه العقار"
              value={formData.details.directions}
              onChange={handleChange}
              className="border p-3 rounded w-full"
            />
          </div>
        </div>

        {/* المزايا */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-4">المزايا</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={amenityInput}
              onChange={(e) => setAmenityInput(e.target.value)}
              placeholder="موقف، مصعد..."
              className="border p-3 rounded flex-1"
            />
            <button
              type="button"
              onClick={addAmenity}
              className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
            >
              إضافة
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {formData.details.amenities.map((a, i) => (
              <span
                key={i}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
              >
                {a}
              </span>
            ))}
          </div>
        </div>

        {/* زر الإرسال */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-8 py-3 rounded hover:bg-indigo-700"
            disabled={loading}
          >
            {loading ? "جاري الإرسال..." : "📩 إرسال الطلب"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePropertyForm;
