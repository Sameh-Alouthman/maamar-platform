import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function ServicesTable() {
  const [services, setServices] = useState([]);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    serviceType: "",
    description: "",
  });
  const [newService, setNewService] = useState({
    serviceType: "",
    description: "",
  });
  const [dropdownOpenId, setDropdownOpenId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);


  const token = localStorage.getItem("token");

  const fetchServices = async () => {
    try {
      const { data } = await axios.get("http://localhost:5300/services", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServices(data);
    } catch (err) {
      toast.error("فشل في جلب الخدمات");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذه الخدمة؟")) return;
    try {
      await axios.delete(`http://localhost:5300/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("تم حذف الخدمة");
      fetchServices();
    } catch (err) {
      toast.error("فشل الحذف");
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      serviceType: service.serviceType,
      description: service.description,
    });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:5300/services/${editingService._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("تم تعديل الخدمة");
      setEditingService(null);
      fetchServices();
    } catch (err) {
      toast.error("فشل التعديل");
    }
  };

  const handleAdd = async () => {
    if (!newService.serviceType || !newService.description) {
      toast.error("يرجى تعبئة كافة الحقول");
      return;
    }

    try {
      await axios.post("http://localhost:5300/services", newService, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("تمت إضافة الخدمة");
      setNewService({ serviceType: "", description: "" });
      fetchServices();
    } catch (err) {
      toast.error("فشل في إضافة الخدمة");
    }
  };

  return (
    <div className="p-4" dir="rtl">
      <h2 className="text-2xl font-bold mb-6">إدارة الخدمات</h2>
      <button
        onClick={() => setShowAddModal(true)}
        className="mb-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        + إضافة خدمة جديدة
      </button>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md text-right">
            <h3 className="text-xl font-semibold mb-4">إضافة خدمة جديدة</h3>

            <label className="block mb-2 font-medium">نوع الخدمة</label>
            <input
              type="text"
              className="w-full border border-gray-300 p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={newService.serviceType}
              onChange={(e) =>
                setNewService({ ...newService, serviceType: e.target.value })
              }
            />

            <label className="block mb-2 font-medium">الوصف</label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={newService.description}
              onChange={(e) =>
                setNewService({ ...newService, description: e.target.value })
              }
            ></textarea>

            <div className="flex justify-between">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
                onClick={() => setShowAddModal(false)}
              >
                إلغاء
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                onClick={() => {
                  handleAdd();
                  setShowAddModal(false);
                }}
              >
                إضافة الخدمة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* جدول الخدمات */}
      <div
        className="overflow-x-auto rounded-lg shadow border border-gray-200"
        dir="rtl"
      >
        <table className="min-w-full text-sm text-right">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 font-semibold border-b border-gray-300">
                نوع الخدمة
              </th>
              <th className="p-3 font-semibold border-b border-gray-300">
                الوصف
              </th>
              <th className="p-3 font-semibold border-b border-gray-300 text-center">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody>
            {services.length > 0 ? (
              services.map((service) => (
                <tr
                  key={service._id}
                  className="border-t border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="p-3">{service.serviceType}</td>
                  <td className="p-3 max-w-xs truncate">
                    {service.description}
                  </td>
                  <td className="p-3 text-center relative">
                    <button
                      onClick={() =>
                        setDropdownOpenId(
                          dropdownOpenId === service._id ? null : service._id
                        )
                      }
                      className="text-gray-700 hover:text-black text-xl"
                    >
                      ⋮
                    </button>

                    {dropdownOpenId === service._id && (
                      <div className="absolute top-10 right-0 bg-white border rounded shadow-md z-50 mt-1 text-sm w-32">
                        <button
                          onClick={() => {
                            handleEdit(service);
                            setDropdownOpenId(null);
                          }}
                          className="block w-full text-right px-4 py-2 hover:bg-gray-100"
                        >
                          تعديل
                        </button>
                        <button
                          onClick={() => {
                            handleDelete(service._id);
                            setDropdownOpenId(null);
                          }}
                          className="block w-full text-right px-4 py-2 text-red-600 hover:bg-gray-100"
                        >
                          حذف
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  لا توجد خدمات حالياً.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* نافذة التعديل */}
      {editingService && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md text-right">
            <h3 className="text-xl font-semibold mb-4">تعديل الخدمة</h3>

            <label className="block mb-2 font-medium">نوع الخدمة</label>
            <input
              type="text"
              className="w-full border border-gray-300 p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={formData.serviceType}
              onChange={(e) =>
                setFormData({ ...formData, serviceType: e.target.value })
              }
            />

            <label className="block mb-2 font-medium">الوصف</label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>

            <div className="flex justify-between">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
                onClick={() => setEditingService(null)}
              >
                إلغاء
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                onClick={handleUpdate}
              >
                حفظ التعديل
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
