// import React, { useState, useEffect } from "react";

// export default function RequestsTable({ requests, providers, onFilter }) {
//   const [statusFilter, setStatusFilter] = useState("");
//   const [providerFilter, setProviderFilter] = useState("");

//   const handleFilterApply = () => {
//     onFilter({ status: statusFilter, acceptedBy: providerFilter });
//   };

//   return (
//     <div className="overflow-x-auto mt-6 rounded-lg shadow border border-gray-200" dir="rtl">
//       {/* قسم الفلاتر */}
//       <div className="flex gap-4 mb-4 px-4 pt-4 items-center">
//         {/* فلتر الحالة */}
//         <div>
//           <label className="block mb-1 font-semibold text-gray-700">حالة الطلب</label>
//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="border border-gray-300 rounded px-3 py-1"
//           >
//             <option value="">الكل</option>
//             <option value="pending">معلّق</option>
//             <option value="accepted">قيد التنفيذ</option>
//             <option value="completed">مكتمل</option>
//           </select>
//         </div>

//         {/* فلتر مزود الخدمة */}
//         <div>
//           <label className="block mb-1 font-semibold text-gray-700">مقدم الخدمة</label>
//           <select
//             value={providerFilter}
//             onChange={(e) => setProviderFilter(e.target.value)}
//             className="border border-gray-300 rounded px-3 py-1"
//           >
//             <option value="">الكل</option>
//             {providers.map((prov) => (
//               <option key={prov._id} value={prov._id}>
//                 {prov.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* زر تطبيق الفلترة */}
//         <button
//           onClick={handleFilterApply}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//         >
//           تطبيق الفلترة
//         </button>
//       </div>

//       {/* جدول الطلبات */}
//       <table className="min-w-full text-sm text-right">
//         <thead className="bg-gray-100 text-gray-700">
//           <tr>
//             <th className="p-3 font-semibold">#</th>
//             <th className="p-3 font-semibold">الزبون</th>
//             <th className="p-3 font-semibold">مقدم الخدمة</th>
//             <th className="p-3 font-semibold">نوع الخدمة</th>
//             <th className="p-3 font-semibold">الوصف</th>
//             <th className="p-3 font-semibold">الموقع</th>
//             <th className="p-3 font-semibold">الحالة</th>
//             <th className="p-3 font-semibold">تاريخ الإرسال</th>
//           </tr>
//         </thead>
//         <tbody>
//           {requests && requests.length > 0 ? (
//             requests.map((req, index) => (
//               <tr
//                 key={req._id}
//                 className="border-t border-gray-200 hover:bg-gray-50 transition"
//               >
//                 <td className="p-3">{index + 1}</td>
//                 <td className="p-3">{req.clientId?.name || "-"}</td>
//                 <td className="p-3">{req.acceptedBy?.name || "لم يتم القبول بعد"}</td>
//                 <td className="p-3">{req.serviceId?.serviceType || "-"}</td>
//                 <td className="p-3 max-w-xs truncate">{req.serviceId?.description || "-"}</td>
//                 <td className="p-3">{req.location || "-"}</td>
//                 <td className="p-3">
//                   <span
//                     className={`px-2 py-1 rounded text-white text-xs ${
//                       req.status === "pending"
//                         ? "bg-yellow-500"
//                         : req.status === "accepted"
//                         ? "bg-blue-500"
//                         : req.status === "completed"
//                         ? "bg-green-600"
//                         : "bg-gray-500"
//                     }`}
//                   >
//                     {req.status === "pending"
//                       ? "معلّق"
//                       : req.status === "accepted"
//                       ? "قيد التنفيذ"
//                       : req.status === "completed"
//                       ? "مكتمل"
//                       : req.status}
//                   </span>
//                 </td>
//                 <td className="p-3">{new Date(req.createdAt).toLocaleDateString()}</td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="8" className="p-4 text-center text-gray-500">
//                 لا توجد طلبات متاحة.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";

export default function RequestsTable({ requests, providers, onFilter }) {
  const [statusFilter, setStatusFilter] = useState("");
  const [providerFilter, setProviderFilter] = useState("");

  const handleFilterApply = () => {
    onFilter({ status: statusFilter, acceptedBy: providerFilter });
  };

  return (
    <div
      className="overflow-x-auto mt-6 rounded-lg shadow border border-gray-200"
      dir="rtl"
    >
      {/* قسم الفلاتر */}
      <div className="flex gap-4 mb-4 px-4 pt-4 items-center">
        {/* فلتر الحالة */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">
            حالة الطلب
          </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1"
          >
            <option value="">الكل</option>
            <option value="pending">معلّق</option>
            <option value="accepted">قيد التنفيذ</option>
            <option value="completed">مكتمل</option>
          </select>
        </div>

        {/* فلتر مزود الخدمة */}
        <div>
          <label className="block mb-1 font-semibold text-gray-700">
            مقدم الخدمة
          </label>
          <select
            value={providerFilter}
            onChange={(e) => setProviderFilter(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1"
          >
            <option value="">الكل</option>
            {providers.map((prov) => (
              <option key={prov._id} value={prov._id}>
                {prov.name}
              </option>
            ))}
          </select>
        </div>

        {/* زر تطبيق الفلترة */}
        <button
          onClick={handleFilterApply}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          تطبيق الفلترة
        </button>
      </div>

      {/* جدول الطلبات */}
      <table className="min-w-full text-sm text-right">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3 font-semibold">#</th>
            <th className="p-3 font-semibold">الزبون</th>
            <th className="p-3 font-semibold">مقدم الخدمة</th>
            <th className="p-3 font-semibold">نوع الخدمة</th>
            <th className="p-3 font-semibold">الوصف</th>
            <th className="p-3 font-semibold">الموقع</th>
            <th className="p-3 font-semibold">الحالة</th>
            <th className="p-3 font-semibold">تاريخ الإرسال</th>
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
                <td className="p-3">{req.clientId?.name || "-"}</td>
                <td className="p-3">
                  {req.acceptedBy?.name || "لم يتم القبول بعد"}
                </td>
                <td className="p-3">{req.serviceId?.serviceType || "-"}</td>
                <td className="p-3 max-w-xs truncate">
                  {req.serviceId?.description || "-"}
                </td>
                <td className="p-3">{req.location || "-"}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      req.status === "pending"
                        ? "bg-yellow-500"
                        : req.status === "accepted"
                        ? "bg-blue-500"
                        : req.status === "completed"
                        ? "bg-green-600"
                        : "bg-gray-500"
                    }`}
                  >
                    {req.status === "pending"
                      ? "معلّق"
                      : req.status === "accepted"
                      ? "قيد التنفيذ"
                      : req.status === "completed"
                      ? "مكتمل"
                      : req.status}
                  </span>
                </td>
                <td className="p-3">
                  {new Date(req.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="p-4 text-center text-gray-500">
                لا توجد طلبات متاحة.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
