import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

export default function Register() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "",
    serviceType: "",
    description: "",
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const {
      name,
      email,
      phone,
      password,
      confirmPassword,
      role,
      serviceType,
      description,
    } = values;

    try {
      // تحقق من كلمات السر
      if (password !== confirmPassword) {
        toast.error("❌ تأكيد كلمة المرور غير مطابق.");
        return;
      }

      if (!role) {
        toast.error("❌ الرجاء اختيار نوع الحساب.");
        return;
      }

      // إرسال بيانات المستخدم للتسجيل
      await axios.post("http://localhost:5300/user/register", {
        name,
        email,
        phone,
        password,
        role,
      });

      // إن كان مقدم خدمة، أرسل بيانات الخدمة
      if (role === "serviceProvider") {
        const loginRes = await axios.post("http://localhost:5300/user/login", {
          email,
          password,
        });

        const token = loginRes.data.token;

        await axios.post(
          "http://localhost:5300/requests/add-provider-service",
          {
            serviceType,
            description,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      toast.success("✅ تم إنشاء الحساب بنجاح!");
      navigate("/login");
    } catch (err) {
      const msg =
        err.response?.data?.msg ||
        err.response?.data?.error ||
        "فشل في إنشاء الحساب.";
      toast.error(`❌ ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eef4f8] to-[#f9fbfd] pt-32 pb-16 px-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6">
          <div className="text-center">
            <img
              src="/image/logo.png"
              alt="شعار"
              className="mx-auto h-12 w-auto"
            />
            <h1 className="text-2xl font-bold text-gray-800 mt-3">
              إنشاء حساب جديد
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-right">
            {/* الاسم الكامل */}
            <Input
              label="الاسم الكامل"
              name="name"
              handleChange={handleChange}
            />
            <Input
              label="البريد الإلكتروني"
              name="email"
              type="email"
              handleChange={handleChange}
            />
            <Input
              label="رقم الهاتف"
              name="phone"
              handleChange={handleChange}
            />
            <Input
              label="كلمة المرور"
              name="password"
              type="password"
              handleChange={handleChange}
            />
            <Input
              label="تأكيد كلمة المرور"
              name="confirmPassword"
              type="password"
              handleChange={handleChange}
            />

            {/* نوع الحساب */}
            <div>
              <label className="block mb-1 text-gray-700 text-sm font-medium">
                نوع الحساب
              </label>
              <select
                name="role"
                value={values.role}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option value="">اختر نوع الحساب</option>
                <option value="client">عميل</option>
                <option value="seller">بائع</option>
                <option value="serviceProvider">مقدم خدمة</option>
              </select>
            </div>

            {/* إذا مقدم خدمة، أظهر الحقول الإضافية */}
            {values.role === "serviceProvider" && (
              <>
                <div>
                  <label className="block mb-1 text-gray-700 text-sm font-medium">
                    نوع الخدمة
                  </label>
                  <select
                    name="serviceType"
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    <option value="">اختر نوع الخدمة</option>
                    <option value="painting">دهان</option>
                    <option value="metalwork">حدادة</option>
                    <option value="carpentry">نجارة</option>
                    <option value="plumbing">سباكة</option>
                    <option value="electricity">كهرباء</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-gray-700 text-sm font-medium">
                    وصف الخدمة
                  </label>
                  <textarea
                    name="description"
                    onChange={handleChange}
                    rows={3}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
                    placeholder="صف خدمتك بإيجاز..."
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              {loading ? "جاري المعالجة..." : "إنشاء حساب"}
            </button>
          </form>

          <p className="text-sm text-center text-gray-600 mt-4" dir="rtl">
            لديك حساب؟{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-blue-600 hover:underline"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

// 🧩 مكون لإعادة استخدام حقول الإدخال
function Input({ label, name, handleChange, type = "text" }) {
  return (
    <div>
      <label className="block mb-1 text-gray-700 text-sm font-medium">
        {label}
      </label>
      <input
        type={type}
        name={name}
        onChange={handleChange}
        required
        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
    </div>
  );
}
