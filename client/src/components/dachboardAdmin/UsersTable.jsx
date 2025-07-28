import React, { useState, useMemo } from "react";

export default function UsersTable({ users }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterRole, setFilterRole] = useState("");

  // فلترة المستخدمين داخليًا حسب الدور المختار
  const filteredUsers = useMemo(() => {
    if (!filterRole) return users;
    return users.filter((user) => user.role === filterRole);
  }, [users, filterRole]);

  return (
    <div
      className="overflow-x-auto mt-6 rounded-lg shadow border border-gray-200"
      dir="rtl"
    >
      <h2 className="text-xl font-bold mb-4 text-blue-700 px-4 pt-4">
        المستخدمون
      </h2>
      <table className="min-w-full text-sm text-right">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3 font-semibold">#</th>
            <th className="p-3 font-semibold">الاسم</th>
            <th className="p-3 font-semibold">البريد الإلكتروني</th>
            <th className="p-3 font-semibold">رقم الهاتف</th>
            <th className="p-3 font-semibold">
              الدور
              <br />
              <select
                className="mt-1 border border-gray-300 rounded px-2 py-1 text-sm"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="">الكل</option>
                <option value="client">زبون</option>
                <option value="seller">بائع</option>
                <option value="serviceProvider">مقدم خدمة</option>
                <option value="admin">مدير</option>
              </select>
            </th>
            <th className="p-3 font-semibold">تاريخ التسجيل</th>
            <th className="p-3 font-semibold">تفاصيل</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers && filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) => (
              <tr
                key={user._id}
                className="border-t border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3 max-w-xs truncate">{user.name}</td>
                <td className="p-3 max-w-xs truncate">{user.email}</td>
                <td className="p-3">{user.phone}</td>
                <td className="p-3">{renderRoleWithColor(user.role)}</td>
                <td className="p-3">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => setSelectedUser(user)}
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
                لا توجد مستخدمين.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* مودال تفاصيل المستخدم (اختياري) */}
      {/* {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )} */}
    </div>
  );
}

function renderRoleWithColor(role) {
  let className = "px-2 py-1 rounded text-white text-xs ";

  switch (role) {
    case "client":
      className += "bg-blue-500";
      return <span className={className}>زبون</span>;
    case "seller":
      className += "bg-green-500";
      return <span className={className}>بائع</span>;
    case "serviceProvider":
      className += "bg-yellow-500 text-black";
      return <span className={className}>مقدم خدمة</span>;
    case "admin":
      className += "bg-red-600";
      return <span className={className}>مدير</span>;
    default:
      return role;
  }
}
