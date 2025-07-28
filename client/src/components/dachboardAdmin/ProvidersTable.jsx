import React from "react";

export default function ProvidersTable({ providers }) {
  return (
    <div className="overflow-x-auto mt-6 rounded-lg shadow-md border border-gray-200">
      <table className="min-w-full text-right text-sm" dir="rtl">
        <thead className="bg-gray-100 text-gray-700 text-sm">
          <tr>
            <th className="p-3">#</th>
            <th className="p-3">الاسم</th>
            <th className="p-3">البريد الإلكتروني</th>
            <th className="p-3">رقم الهاتف</th>
            <th className="p-3">الخدمة</th>
            <th className="p-3">تاريخ التسجيل</th>
          </tr>
        </thead>
        <tbody>
          {providers?.length > 0 ? (
            providers.map((provider, index) => (
              <tr
                key={provider._id}
                className="border-t border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{provider.name}</td>
                <td className="p-3">{provider.email}</td>
                <td className="p-3">{provider.phone}</td>
                <td className="p-3">{provider.serviceTitle || "-"}</td>
                <td className="p-3">
                  {new Date(provider.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="p-4 text-center text-gray-500">
                لا يوجد مقدمو خدمات حالياً.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
