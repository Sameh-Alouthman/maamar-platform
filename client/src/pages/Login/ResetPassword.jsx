import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const email = localStorage.getItem("reset-email");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5300/user/reset-password",
        {
          email,
          resetCode,
          newPassword,
        }
      );
      setMessage(res.data.msg);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.msg || "حدث خطأ ما");
    }
  };

  return (
    <div>
      <Header />

      <div className="min-h-screen p-20 flex items-center justify-center bg-[url('/images/cloud-computing-illustration-technology.jpg')] bg-cover bg-center px-4">
        <div className="bg-white/30 backdrop-blur-md rounded-3xl p-10 w-full max-w-md shadow-lg border border-white/30 text-gray-900">
          <div className="text-center mb-6">
            <img
              src="image/logo.png"
              alt="شعار"
              className="mx-auto h-12 w-auto"
            />
            <h1 className="text-xl font-bold text-[#0d1a26] mt-2">معمار</h1>
          </div>
          <h2 className="text-3xl font-extrabold text-center mb-8 text-[#0d1a26]">
            تغيير كلمة المرور
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder="أدخل رمز التحقق"
              value={resetCode}
              onChange={(e) => setResetCode(e.target.value)}
              required
              className="w-full px-5 py-3 rounded-xl bg-white border border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-400 transition text-gray-900 placeholder-gray-400"
            />
            <input
              type="password"
              placeholder="كلمة المرور الجديدة"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="w-full px-5 py-3 rounded-xl bg-white border border-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-400 transition text-gray-900 placeholder-gray-400"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-semibold text-lg shadow-md"
            >
              إعادة تعيين
            </button>
          </form>
          {message && (
            <p className="mt-6 text-center text-sm text-red-600 font-medium">
              {message}
            </p>
          )}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-6 w-full bg-gray-200 text-gray-700 py-2 rounded-md hover:bg-gray-300 transition duration-200"
          >
            ← رجوع
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
