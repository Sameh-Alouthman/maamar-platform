import React from "react";

export default function ClientRequestsTable({ clientRequests }) {
  return (
    <div
      className="overflow-x-auto mt-6 rounded-lg shadow border border-gray-200"
      dir="rtl"
    >
      <h2 className="text-xl font-bold mb-4 text-blue-700 px-4 pt-4">
        طلبات العملاء
      </h2>
      <table className="min-w-full text-sm text-right">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3 font-semibold">#</th>
            <th className="p-3 font-semibold">العميل</th>
            <th className="p-3 font-semibold">العقار</th>
            <th className="p-3 font-semibold">الرسالة</th>
            <th className="p-3 font-semibold">الحالة</th>
            <th className="p-3 font-semibold">تاريخ الطلب</th>
          </tr>
        </thead>
        <tbody>
          {clientRequests && clientRequests.length > 0 ? (
            clientRequests.map((req, index) => (
              <tr
                key={req._id}
                className="border-t border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{req.clientId?.name || "-"}</td>
                <td
                  className="p-3 max-w-xs truncate"
                  title={req.propertyId?.title || "-"}
                >
                  {req.propertyId?.title || "-"}
                </td>
                <td className="p-3 max-w-xs truncate" title={req.message}>
                  {req.message}
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      req.status === "pending"
                        ? "bg-yellow-500"
                        : req.status === "contacted"
                        ? "bg-blue-500"
                        : req.status === "closed"
                        ? "bg-green-600"
                        : "bg-gray-500"
                    }`}
                  >
                    {translateStatus(req.status)}
                  </span>
                </td>
                <td className="p-3">
                  {new Date(req.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="p-4 text-center text-gray-500">
                لا توجد طلبات عملاء.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function translateStatus(status) {
  switch (status) {
    case "pending":
      return "قيد الانتظار";
    case "contacted":
      return "تم التواصل";
    case "closed":
      return "مغلقة";
    default:
      return status;
  }
}
