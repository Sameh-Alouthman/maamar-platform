import React from "react";
import clsx from "clsx";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

const RequestCard = ({ request }) => {
  const { requestType, status, createdAt, ticketNumber, propertyId } = request;

  return (
    <div className="p-4 border rounded shadow-sm bg-white">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold">طلب: {requestType}</h3>
        <span
          className={clsx("px-2 py-1 rounded text-sm", statusColors[status])}
        >
          {status}
        </span>
      </div>
      <p>📍 عقار: {propertyId?.title || "—"}</p>
      <p>💸 السعر: {propertyId?.price ? `${propertyId.price} ل.س` : "—"}</p>
      <p>📌 الموقع: {propertyId?.location || "—"}</p>
      <p>🎫 رقم التذكرة: {ticketNumber}</p>
      <p className="text-sm text-gray-500">
        🕒 {new Date(createdAt).toLocaleString("ar-SY")}
      </p>
    </div>
  );
};

export default RequestCard;
