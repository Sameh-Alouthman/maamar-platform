import React from "react";
import { ClockIcon } from "@heroicons/react/24/outline"; // أيقونة للوقت أو السجل

const historyData = [
  {
    id: 1,
    title: "تمت إضافة خدمة جديدة",
    timestamp: "2025-07-17 15:30",
  },
  {
    id: 2,
    title: "تم حذف مستخدم",
    timestamp: "2025-07-16 10:12",
  },
  {
    id: 3,
    title: "تم تعديل طلب",
    timestamp: "2025-07-15 08:45",
  },
  // أضف المزيد من الأحداث إن أردت
];

export default function HistoryLog() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-full">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-700">
        <ClockIcon className="h-5 w-5 text-blue-500" />
        سجل الأحداث
      </h2>
      <ul className="space-y-4">
        {historyData.map((item) => (
          <li
            key={item.id}
            className="border-l-4 border-blue-500 pl-4 text-gray-600"
          >
            <div className="font-medium">{item.title}</div>
            <div className="text-sm text-gray-400">{item.timestamp}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
