import React, { useState } from "react";
import axios from "axios";

export default function PropertyDetailsModal({ request, onClose }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(request.status);

  const token = localStorage.getItem("token");

  async function handleUpdateStatus(newStatus) {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.put(
        `http://localhost:5300/property/requests/${request._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStatus(res.data.request.status);
      alert("تم تحديث حالة الطلب بنجاح");
      onClose();
    } catch (err) {
      setError("فشل تحديث حالة الطلب. حاول مرة أخرى.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-lg w-full"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <h2 className="text-xl font-bold mb-4 text-blue-700">تفاصيل الطلب</h2>

        <p>
          <strong>البائع:</strong> {request.sellerId?.name || "-"}
        </p>
        <p>
          <strong>نوع الطلب:</strong>{" "}
          {translateRequestType(request.requestType)}
        </p>
        <p>
          <strong>رقم التذكرة:</strong> {request.ticketNumber}
        </p>
        <p>
          <strong>الحالة:</strong>{" "}
          <span
            className={`px-2 py-1 rounded text-white ${
              status === "pending"
                ? "bg-yellow-500"
                : status === "approved"
                ? "bg-green-600"
                : status === "rejected"
                ? "bg-red-600"
                : "bg-gray-500"
            }`}
          >
            {translateStatus(status)}
          </span>
        </p>
        <p className="mt-2 whitespace-pre-wrap">
          <strong>التفاصيل:</strong>{" "}
          {typeof request.details === "object"
            ? JSON.stringify(request.details, null, 2)
            : request.details}
        </p>

        {error && (
          <p className="text-red-600 mt-2 font-semibold" dir="rtl">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-4">
          <button
            disabled={loading || status === "approved"}
            onClick={() => handleUpdateStatus("approved")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            قبول
          </button>
          <button
            disabled={loading || status === "rejected"}
            onClick={() => handleUpdateStatus("rejected")}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50"
          >
            رفض
          </button>
          <button
            disabled={loading}
            onClick={onClose}
            className="px-4 py-2 rounded border"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}

function translateRequestType(type) {
  switch (type) {
    case "create":
      return "إنشاء";
    case "update":
      return "تعديل";
    case "delete":
      return "حذف";
    default:
      return type;
  }
}

function translateStatus(status) {
  switch (status) {
    case "pending":
      return "قيد الانتظار";
    case "approved":
      return "مقبول";
    case "rejected":
      return "مرفوض";
    default:
      return status;
  }
}
