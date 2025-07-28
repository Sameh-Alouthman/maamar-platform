import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function PropertyRequestModal({
  request,
  onClose,
  onStatusUpdate,
}) {
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const handleStatusChange = async (newStatus) => {
    if (loading) return;
    setLoading(true);
    try {
      await axios.put(
        `http://localhost:5300/property/requests/${request._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(
        `تم تحديث حالة الطلب إلى ${
          newStatus === "approved" ? "مقبول" : "مرفوض"
        }`
      );
      onStatusUpdate(newStatus);
      onClose();
    } catch (error) {
      toast.error("فشل تحديث حالة الطلب");
    }
    setLoading(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50"
      dir="rtl"
    >
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6">
        <h2 className="text-xl font-bold mb-4">تفاصيل طلب العقار</h2>

        <div className="mb-4">
          <p>
            <strong>رقم التذكرة:</strong> {request.ticketNumber}
          </p>
          <p>
            <strong>نوع الطلب:</strong>{" "}
            {request.requestType === "create"
              ? "إنشاء"
              : request.requestType === "update"
              ? "تحديث"
              : "حذف"}
          </p>
          <p>
            <strong>الحالة الحالية:</strong> {request.status}
          </p>
          <p className="mt-2">
            <strong>التفاصيل:</strong>
          </p>
          <pre className="bg-gray-100 p-2 rounded max-h-40 overflow-auto text-sm">
            {JSON.stringify(request.details, null, 2)}
          </pre>
        </div>

        <div className="flex justify-between">
          <button
            disabled={loading}
            onClick={() => handleStatusChange("rejected")}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            رفض
          </button>
          <button
            disabled={loading}
            onClick={() => handleStatusChange("approved")}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            نشر
          </button>
          <button
            onClick={onClose}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
