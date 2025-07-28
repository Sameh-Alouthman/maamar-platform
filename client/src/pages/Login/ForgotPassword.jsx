import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5300/user/forgot-password",
        { email }
      );
      setMessage(res.data.msg);
      localStorage.setItem("reset-email", email);
      navigate("/reset-password");
    } catch (err) {
      setMessage(err.response?.data?.msg || "An error occurred");
    }
  };

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-[#f0f6fc] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white shadow-xl rounded-lg p-8">
          {/* شعار معمار */}
          <div className="text-center mb-6">
            <img
              src="image/logo.png"
              alt="شعار"
              className="mx-auto h-12 w-auto"
            />
            <h1 className="text-xl font-bold text-[#0d1a26] mt-2">معمار</h1>
          </div>

          <h2 className="text-center text-2xl font-bold text-gray-800 mb-6">
            استعادة كلمة المرور
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-right">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="ادخل بريدك الإلكتروني"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200 font-semibold"
            >
              إرسال رمز التحقق
            </button>
          </form>

          {message && (
            <p className="mt-4 text-center text-sm text-gray-600">{message}</p>
          )}

          {/* زر الرجوع */}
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
