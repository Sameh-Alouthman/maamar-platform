import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { toast } from "react-toastify";

function ProviderDashboard() {
  const [availableRequests, setAvailableRequests] = useState([]);
  const [myAcceptedRequests, setMyAcceptedRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("pending");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const providerId = user?._id;

  const translateServiceType = (type) => {
    const translations = {
      plumbing: "سباكة",
      electrical: "كهرباء",
      cleaning: "تنظيف",
      painting: "دهان",
      carpentry: "نجارة",
      delivery: "توصيل",
      maintenance: "صيانة",
      gardening: "تنسيق حدائق",
      other: "أخرى",
    };
    return translations[type] || type;
  };

  useEffect(() => {
    setLoading(true);

    axios
      .get("http://localhost:5300/requests/provider/pending", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setAvailableRequests(res.data))
      .catch((err) =>
        console.error("فشل في جلب الطلبات الخاصة بالمزود:", err.message)
      );

    axios
      .get("http://localhost:5300/requests/provider", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setMyAcceptedRequests(res.data))
      .catch((err) =>
        console.error("فشل في جلب الطلبات المقبولة:", err.message)
      )
      .finally(() => setLoading(false));
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.put(
        `http://localhost:5300/requests/accept/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("✅ تم تأكيد الطلب");

      // العثور على الطلب المقبول وتحويله إلى الطلب الجديد
      const acceptedRequest = availableRequests.find((req) => req._id === id);
      const updatedAccepted = {
        ...acceptedRequest,
        status: "accepted",
        serviceId: { serviceType: acceptedRequest.serviceType }, // محاكاة الهيكل
      };

      // تحديث الحالة المحلية
      setAvailableRequests((prev) => prev.filter((req) => req._id !== id));
      setMyAcceptedRequests((prev) => [...prev, updatedAccepted]);
    } catch (err) {
      console.error("خطأ أثناء تأكيد الطلب:", err.message);
    }
  };

  const handleComplete = async () => {
    const { _id, finalPrice, providerNotes } = selectedRequest;
    try {
      await axios.put(
        `http://localhost:5300/requests/complete/${_id}`,
        { finalPrice, providerNotes },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("🎯 تم إنهاء الطلب");
      setSelectedRequest(null);

      // تحديث حالة الطلب إلى "completed"
      setMyAcceptedRequests((prev) =>
        prev.map((req) =>
          req._id === _id ? { ...req, status: "completed" } : req
        )
      );
    } catch (err) {
      console.error("فشل في إنهاء الطلب:", err.message);
    }
  };

  const filteredAcceptedRequests = myAcceptedRequests.filter((req) => {
    if (filter === "accepted") return req.status === "accepted";
    if (filter === "completed") return req.status === "completed";
    return true;
  });

  return (
    <div>
      <Header />
      <div dir="rtl" className="p-6 min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          لوحة مزود الخدمة 👷‍♂️
        </h1>

        {/* فلترة */}
        <div className="mb-6 px-20 pt-5">
          <label className="block mb-2 font-bold">فلترة حسب الحالة:</label>
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setFilter("pending")}
              className={`px-4 py-2 rounded font-bold ${
                filter === "pending"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              الطلبات المتاحة
            </button>
            <button
              onClick={() => setFilter("accepted")}
              className={`px-4 py-2 rounded font-bold ${
                filter === "accepted"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              طلباتي الحالية
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-4 py-2 rounded font-bold ${
                filter === "completed"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              الطلبات المنتهية
            </button>
          </div>
        </div>

        {/* جدول الطلبات */}
        {loading ? (
          <p>جاري التحميل...</p>
        ) : (
          <div className="overflow-x-auto px-20 py-5">
            <table className="w-full border border-gray-300 bg-white rounded shadow text-right">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-3 font-bold">نوع الخدمة</th>
                  <th className="p-3 font-bold">الموقع</th>
                  <th className="p-3 font-bold">الوصف</th>
                  <th className="p-3 font-bold">الحالة</th>
                  <th className="p-3 font-bold">الإجراء</th>
                </tr>
              </thead>
              <tbody>
                {filter === "pending"
                  ? availableRequests.map((req) => (
                      <tr key={req._id} className="border-t">
                        <td className="p-3">
                          {translateServiceType(req.serviceType)}
                        </td>
                        <td className="p-3">{req.location}</td>
                        <td className="p-3">{req.description}</td>
                        <td className="p-3">متاح</td>
                        <td className="p-3">
                          <button
                            onClick={() => handleAccept(req._id)}
                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                          >
                            تأكيد الطلب
                          </button>
                        </td>
                      </tr>
                    ))
                  : filteredAcceptedRequests.map((req) => (
                      <tr key={req._id} className="border-t">
                        <td className="p-3">{req.serviceId.serviceType}</td>
                        <td className="p-3">{req.location}</td>
                        <td className="p-3">{req.description}</td>
                        <td className="p-3">
                          {req.status === "accepted" ? "مقبول" : "منتهي"}
                        </td>
                        <td className="p-3">
                          {req.status === "accepted" ? (
                            <button
                              onClick={() =>
                                setSelectedRequest({
                                  _id: req._id,
                                  finalPrice: "",
                                  providerNotes: "",
                                })
                              }
                              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                              إنهاء الطلب
                            </button>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        )}

        {/* نموذج إنهاء الطلب */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded w-96 shadow-lg">
              <h2 className="text-lg font-bold mb-4">إنهاء الطلب</h2>
              <input
                type="number"
                placeholder="السعر النهائي"
                value={selectedRequest.finalPrice}
                onChange={(e) =>
                  setSelectedRequest({
                    ...selectedRequest,
                    finalPrice: e.target.value,
                  })
                }
                className="border w-full mb-3 px-3 py-2 rounded"
              />
              <textarea
                placeholder="ملاحظات المزود"
                value={selectedRequest.providerNotes}
                onChange={(e) =>
                  setSelectedRequest({
                    ...selectedRequest,
                    providerNotes: e.target.value,
                  })
                }
                className="border w-full mb-3 px-3 py-2 rounded"
              />
              <div className="flex justify-between">
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="bg-gray-500 text-white px-4 py-2 rounded"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleComplete}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  إنهاء
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default ProviderDashboard;
