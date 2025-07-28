import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState([]);
  const [editPopup, setEditPopup] = useState(null);
  const [editData, setEditData] = useState({ description: "", location: "" });
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const translateServiceType = (type) => {
    const translations = {
      plumbing: "سباكة",
      electricity: "كهرباء",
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
    if (!token) return navigate("/login");

    const fetchData = async () => {
      try {
        // جلب الملف الشخصي
        const profileRes = await axios.get(
          "http://localhost:5300/user/profile",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setUser(profileRes.data);

        // جلب الطلبات
        const requestsRes = await axios.get(
          "http://localhost:5300/requests/my-requests",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setRequests(requestsRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        toast.error("حدث خطأ أثناء تحميل البيانات.");
        setLoading(false);
      }
    };

    fetchData();
  }, [token, navigate]);

  const pendingRequests = requests.filter((r) => r.status === "pending");
  const ongoingRequests = requests.filter((r) => r.status === "accepted");
  const completedRequests = requests.filter((r) => r.status === "completed");

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف الطلب؟")) return;
    try {
      const res = await axios.delete(`http://localhost:5300/requests/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.msg || "تم حذف الطلب بنجاح");
      setRequests(requests.filter((r) => r._id !== id));
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "فشل حذف الطلب، حاول مرة أخرى.");
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:5300/requests/${editPopup._id}`,
        editData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.msg || "تم تعديل الطلب بنجاح");
      setRequests(
        requests.map((r) => (r._id === editPopup._id ? res.data.request : r))
      );
      setEditPopup(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "فشل تعديل الطلب، حاول مرة أخرى.");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-24 text-gray-500">جاري التحميل...</div>
    );
  }

  if (!user) {
    return (
      <div className="text-center mt-24 text-red-500">
        تعذر تحميل الملف الشخصي.
      </div>
    );
  }

  const RequestCard = ({ request, isPending }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
      <div className="relative rounded-xl border border-gray-200 bg-white shadow p-6 text-right space-y-2">
        <h4 className="font-bold text-blue-700">
          🛠️ {translateServiceType(request.serviceType)}
        </h4>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">الوصف:</span>{" "}
          {request.description || "لا يوجد وصف"}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">📍 الموقع:</span> {request.location}
        </p>
        <p className="text-sm text-gray-500">
          <span className="font-semibold">🎟️ رقم التذكرة:</span>{" "}
          {request.ticketNumber}
        </p>
        {request.acceptedBy && (
          <p className="text-sm text-gray-500">
            <span className="font-semibold">تم القبول بواسطة:</span>{" "}
            {request.acceptedBy.name} ({request.acceptedBy.phone})
          </p>
        )}

        {/* قائمة الأزرار الجانبية */}
        {isPending && (
          <div className="absolute top-4 left-4">
            <div className="relative">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="cursor-pointer text-gray-500 hover:text-gray-700 text-lg px-2 py-1"
              >
                ⋮
              </button>
              {menuOpen && (
                <div className="absolute left-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow-lg z-50 text-sm">
                  <button
                    className="block w-full text-right px-4 py-2 hover:bg-yellow-100 text-yellow-700"
                    onClick={() => {
                      setEditPopup(request);
                      setEditData({
                        description: request.description || "",
                        location: request.location || "",
                      });
                      setMenuOpen(false);
                    }}
                  >
                    ✏️ تعديل
                  </button>
                  <button
                    className="block w-full text-right px-4 py-2 hover:bg-red-100 text-red-600"
                    onClick={() => {
                      handleDelete(request._id);
                      setMenuOpen(false);
                    }}
                  >
                    🗑️ حذف
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div dir="rtl">
      <Header />
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen px-4 py-20 bg-[#f9fbfd] text-gray-800">
        {/* معلومات المستخدم */}
        <div className="text-center mb-10">
          <img
            src={user.avatar || "/image/avatar.png"}
            alt="الصورة الشخصية"
            className="w-24 h-18 rounded-full mx-auto mb-4"
          />
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-gray-500">
            {user.role === "client"
              ? "عميل"
              : user.role === "seller"
              ? "بائع عقار"
              : user.role === "admin"
              ? "أدمن"
              : "مقدم خدمة"}
          </p>
          {user.role === "serviceProvider" && user.serviceType && (
            <p className="text-sm text-gray-500">
              نوع الخدمة: {translateServiceType(user.serviceType)}
            </p>
          )}
          <p className="text-sm text-gray-400">{user.phone}</p>
          <p className="text-sm text-gray-400">{user.email}</p>
        </div>

        {/* الأقسام */}
        {[
          { title: "الطلبات المعلقة", data: pendingRequests, pending: true },
          { title: "المشاريع الجارية", data: ongoingRequests },
          { title: "المشاريع المكتملة", data: completedRequests },
        ].map(({ title, data, pending }) => (
          <div className="max-w-6xl mx-auto mb-12" key={title}>
            <h3 className="text-xl font-bold mb-4">{title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.length > 0 ? (
                data.map((req) => (
                  <RequestCard
                    key={req._id}
                    request={req}
                    isPending={pending}
                  />
                ))
              ) : (
                <p className="text-center text-gray-400 col-span-3">
                  لا توجد {title}.
                </p>
              )}
            </div>
          </div>
        ))}

        {/* نافذة التعديل (popup) */}
        {editPopup && (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-30">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md border border-gray-300 z-50">
              <h3 className="text-lg font-bold mb-4">تعديل الطلب</h3>
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    الموقع
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={editData.location}
                    onChange={(e) =>
                      setEditData({ ...editData, location: e.target.value })
                    }
                    required
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">
                    الوصف
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    value={editData.description}
                    onChange={(e) =>
                      setEditData({ ...editData, description: e.target.value })
                    }
                    required
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-300 rounded"
                    onClick={() => setEditPopup(null)}
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                  >
                    حفظ التعديلات
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
