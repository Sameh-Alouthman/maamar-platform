import React from "react";
import { useNavigate} from "react-router-dom";
export default function Sidebar({
  activeSection,
  setActiveSection
}) {
  const navigate = useNavigate();
  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }
  return (
    <aside
      className="w-64 bg-white shadow-lg h-screen fixed right-0 top-0 p-6 z-40"
      dir="rtl"
    >
      <h2 className="text-2xl font-bold mb-6 text-blue-700">لوحة التحكم</h2>

      <nav className="space-y-4 text-gray-700 font-medium">
        <button
          onClick={() => setActiveSection("dashboard")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "dashboard" ? "font-bold text-blue-600" : ""
          }`}
        >
          الرئيسية
        </button>

        <button
          onClick={() => setActiveSection("users")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "users" ? "font-bold text-blue-600" : ""
          }`}
        >
          المستخدمين
        </button>

        <button
          onClick={() => setActiveSection("serviceRequests")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "serviceRequests" ? "font-bold text-blue-600" : ""
          }`}
        >
          طلبات الخدمات
        </button>

        <button
          onClick={() => setActiveSection("propertyRequests")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "propertyRequests"
              ? "font-bold text-blue-600"
              : ""
          }`}
        >
          طلبات العقارات
        </button>

        <button
          onClick={() => setActiveSection("clientRequests")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "clientRequests" ? "font-bold text-blue-600" : ""
          }`}
        >
          طلبات معاينة العقارات
        </button>

        <button
          onClick={() => setActiveSection("services")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "services" ? "font-bold text-blue-600" : ""
          }`}
        >
          الخدمات
        </button>

        <button
          onClick={() => setActiveSection("properties")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "properties" ? "font-bold text-blue-600" : ""
          }`}
        >
          العقارات
        </button>

        <button
          onClick={() => setActiveSection("providers")}
          className={`block w-full text-right hover:text-blue-600 ${
            activeSection === "providers" ? "font-bold text-blue-600" : ""
          }`}
        >
          مزودو الخدمات
        </button>

        <button
          onClick={() => window.open("/", "_blank")}
          className="block w-full text-right hover:text-blue-600"
        >
          تصفّح الموقع
        </button>

        <button
          onClick={handleLogout}
          className="block w-full text-right text-red-600 hover:text-red-800"
        >
          تسجيل خروج
        </button>
      </nav>
    </aside>
  );
}
