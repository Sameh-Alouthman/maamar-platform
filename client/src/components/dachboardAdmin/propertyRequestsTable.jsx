import React, { useState } from "react";
import PropertyDetailsModal from "./PropertyDetailsModal";

export default function PropertyRequestsTable({ requests }) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  return (
    <div
      className="overflow-x-auto mt-6 rounded-lg shadow border border-gray-200"
      dir="rtl"
    >
      <h2 className="text-xl font-bold mb-4 text-blue-700 px-4 pt-4">
        طلبات العقارات
      </h2>
      <table className="min-w-full text-sm text-right">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3 font-semibold">#</th>
            <th className="p-3 font-semibold">البائع</th>
            <th className="p-3 font-semibold">نوع الطلب</th>
            <th className="p-3 font-semibold">رقم التذكرة</th>
            <th className="p-3 font-semibold">الحالة</th>
            <th className="p-3 font-semibold">تاريخ الطلب</th>
            <th className="p-3 font-semibold">تفاصيل</th>
          </tr>
        </thead>
        <tbody>
          {requests && requests.length > 0 ? (
            requests.map((req, index) => (
              <tr
                key={req._id}
                className="border-t border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{req.sellerId?.name || "-"}</td>
                <td className="p-3">{translateRequestType(req.requestType)}</td>
                <td className="p-3">{req.ticketNumber}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      req.status === "pending"
                        ? "bg-yellow-500"
                        : req.status === "approved"
                        ? "bg-green-600"
                        : req.status === "rejected"
                        ? "bg-red-600"
                        : "bg-gray-500"
                    }`}
                  >
                    {translateStatus(req.status)}
                  </span>
                </td>
                <td className="p-3">
                  {new Date(req.createdAt).toLocaleDateString()}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => setSelectedRequest(req)}
                    className="text-blue-600 underline hover:text-blue-800 text-sm"
                  >
                    عرض
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="p-4 text-center text-gray-500">
                لا توجد طلبات عقارات.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* مودال عرض تفاصيل الطلب */}
      {selectedRequest && (
        <PropertyDetailsModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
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
