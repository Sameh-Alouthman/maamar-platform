import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

const SellerDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeRequest, setActiveRequest] = useState(null);
  const navigate = useNavigate();

  const fetchRequests = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5300/property/requests/my",
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setRequests(data);
      setFilteredRequests(data);
    } catch (error) {
      console.error("فشل جلب الطلبات:", error.response?.data?.msg);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    if (!status) {
      setFilteredRequests(requests);
    } else {
      setFilteredRequests(requests.filter((r) => r.status === status));
    }
  };

  const getValue = (req, key) =>
    req.propertyId?.[key] || req.details?.[key] || "—";

  const getArabicStatus = (status) => {
    if (status === "pending") return "معلقة";
    if (status === "approved") return "مقبولة";
    if (status === "rejected") return "مرفوضة";
    return status;
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div>
      <Header />
      <div dir="rtl" className="p-6 max-w-6xl mx-auto min-h-lvh mt-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">الطلبات الخاصة بي 📝</h2>
          <button
            onClick={() => navigate("/create-property")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            ➕ إرسال طلب جديد
          </button>
        </div>

        <div className="mb-4">
          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilter(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">عرض جميع الحالات</option>
            <option value="pending">معلقة</option>
            <option value="approved">مقبولة</option>
            <option value="rejected">مرفوضة</option>
          </select>
        </div>

        {loading ? (
          <p>📦 جارٍ تحميل الطلبات...</p>
        ) : filteredRequests.length === 0 ? (
          <p>🚫 لا توجد طلبات بهذه الحالة.</p>
        ) : (
          <table className="w-full border text-right">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">🎫 رقم التذكرة</th>
                <th className="p-2">🏠 عنوان العقار</th>
                <th className="p-2">📌 الحالة</th>
                <th className="p-2">🕓 التاريخ</th>
                <th className="p-2">📄 التفاصيل</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req) => (
                <tr key={req._id} className="border-b">
                  <td className="p-2">{req.ticketNumber}</td>
                  <td className="p-2">{getValue(req, "title")}</td>
                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        req.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : req.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {getArabicStatus(req.status)}
                    </span>
                  </td>
                  <td className="p-2">
                    {new Date(req.createdAt).toLocaleDateString("ar-SY")}
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => setActiveRequest(req)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeRequest && (
          <div className="bg-white border mt-6 rounded-xl shadow p-6 text-right">
            <h3 className="text-xl font-bold mb-4">📋 تفاصيل الطلب</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <strong>🏠 العنوان:</strong> {getValue(activeRequest, "title")}
              </p>
              <p>
                <strong>📄 الوصف:</strong>{" "}
                {getValue(activeRequest, "description")}
              </p>
              <p>
                <strong>💰 السعر:</strong> {getValue(activeRequest, "price")}{" "}
                ل.س
              </p>
              <p>
                <strong>📍 الموقع:</strong>{" "}
                {getValue(activeRequest, "location")}
              </p>
              <p>
                <strong>📢 نوع العرض:</strong>{" "}
                {getValue(activeRequest, "type") === "sale" ? "بيع" : "إيجار"}
              </p>
              <p>
                <strong>🏡 نوع العقار:</strong>{" "}
                {getValue(activeRequest, "category")}
              </p>
              <p>
                <strong>🎫 رقم التذكرة:</strong> {activeRequest.ticketNumber}
              </p>
              <p>
                <strong>📌 الحالة:</strong>{" "}
                {getArabicStatus(activeRequest.status)}
              </p>
              <p>
                <strong>🕓 تاريخ الإرسال:</strong>{" "}
                {new Date(activeRequest.createdAt).toLocaleString("ar-SY")}
              </p>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SellerDashboard;
