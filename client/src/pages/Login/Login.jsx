import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

export default function Login() {
  const [values, setValues] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5300/user/login", {
        email: values.email,
        password: values.password,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // توجيه حسب الدور
      if (data.user.role === "admin") {
        navigate("/AdminDashPage"); // غيّر هذا حسب اسم صفحة الأدمن
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(
        error.response?.data?.msg ||
          "فشل تسجيل الدخول. تحقق من البريد الإلكتروني أو كلمة المرور."
      );
    }
  };

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-[#f0f6fc] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white shadow-xl rounded-lg p-8">
          <div className="text-center mb-6">
            <img src="image/logo.png" alt="" className="mx-auto h-12 w-auto" />
            <h1 className="text-xl font-bold text-[#0d1a26] mt-2">معمار</h1>
          </div>

          <h2 className="text-center text-2xl font-bold text-gray-800 mb-6">
            تسجيل دخول
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 text-right">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 text-right">
                كلمة المرور
              </label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="text-right">
              <a
                href="/forgot-password"
                className="text-sm text-blue-600 hover:underline"
              >
                هل نسيت كلمة المرور؟
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
            >
              تسجيل دخول
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600" dir="rtl">
            ليس لديك حساب؟{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-blue-600 hover:underline"
            >
              أنشئ حساب
            </button>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
