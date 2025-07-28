import React, { useState } from "react";
import PropertyDetailsModal from "./PropertyDetailsModal";

export default function PropertiesTable({ properties }) {
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <div className="bg-white shadow-md rounded-md p-4 mt-8" dir="rtl">
      <h2 className="text-xl font-bold mb-4 text-gray-800">العقارات</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto text-right">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="px-4 py-2 font-semibold">العنوان</th>
              <th className="px-4 py-2 font-semibold">الموقع</th>
              <th className="px-4 py-2 font-semibold">النوع</th>
              <th className="px-4 py-2 font-semibold">الفئة</th>
              <th className="px-4 py-2 font-semibold">السعر</th>
              <th className="px-4 py-2 font-semibold">الحالة</th>
              <th className="px-4 py-2 font-semibold">تفاصيل</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((prop) => (
              <tr
                key={prop._id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-4 py-2">{prop.title}</td>
                <td className="px-4 py-2">{prop.location}</td>
                <td className="px-4 py-2">
                  {prop.type === "sale" ? "بيع" : "إيجار"}
                </td>
                <td className="px-4 py-2">
                  {translateCategory(prop.category)}
                </td>
                <td className="px-4 py-2">{prop.price} ل.س</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      prop.status === "approved"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {prop.status === "approved" ? "مقبول" : "قيد الانتظار"}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => setSelectedProperty(prop)}
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    عرض
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedProperty && (
        <PropertyDetailsModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}

function translateCategory(category) {
  switch (category) {
    case "apartment":
      return "شقة";
    case "villa":
      return "فيلا";
    case "commercial":
      return "تجاري";
    case "land":
      return "أرض";
    default:
      return category;
  }
}
