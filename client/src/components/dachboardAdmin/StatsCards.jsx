import React from "react";

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-white p-4 rounded shadow text-center">
        <h3 className="text-lg font-bold text-blue-600">الطلبات</h3>
        <p className="text-3xl font-semibold text-gray-800">{stats.requests}</p>
      </div>
      <div className="bg-white p-4 rounded shadow text-center">
        <h3 className="text-lg font-bold text-green-600">الخدمات</h3>
        <p className="text-3xl font-semibold text-gray-800">{stats.services}</p>
      </div>
      <div className="bg-white p-4 rounded shadow text-center">
        <h3 className="text-lg font-bold text-purple-600">المزودون</h3>
        <p className="text-3xl font-semibold text-gray-800">
          {stats.providers}
        </p>
      </div>
    </div>
  );
}
