import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { ServicePopup } from "../components/ServicePopup";
import axios from "axios";

function Service() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [serviceTypeFilter, setServiceTypeFilter] = useState("");

  const [anchorType, setAnchorType] = useState(null);
  const openType = Boolean(anchorType);
  const handleTypeClick = (e) => setAnchorType(e.currentTarget);
  const handleTypeClose = (value) => {
    setServiceTypeFilter(value);
    setAnchorType(null);
  };

  const [showPopup, setShowPopup] = useState(false);
  const [serviceType, setServiceType] = useState("");
  const [serviceId, setServiceId] = useState("");

  const handleButtonClick = (type, id) => {
    setServiceType(type);
    setServiceId(id);
    setShowPopup(true);
  };

  useEffect(() => {
    axios
      .get("http://localhost:5300/services")
      .then((res) => {
        setServices(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ خطأ في جلب الخدمات:", err.message);
        setError("فشل في تحميل الخدمات");
        setLoading(false);
      });
  }, []);

  // الترجمة لأسماء الخدمة
  const translateType = (type) => {
    const map = {
      painting: "دهان",
      metalwork: "حدادة",
      carpentry: "نجارة",
      plumbing: "سباكة",
      electricity: "كهرباء",
      cleaning: "تنظيف",
      decor: "ديكورات",
      other: "أخرى",
    };
    return map[type] || type;
  };

  // فلترة حسب نوع الخدمة
  const filteredServices =
    serviceTypeFilter === ""
      ? services
      : services.filter((s) => s.serviceType === serviceTypeFilter);

  return (
    <div>
      <Header />
      <br />
      <br />
      <br />
      <br />
      <div dir="rtl" className="container mx-auto px-4 py-8 min-h-200">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            كل الخدمات المنزلية
          </h1>
          <Button
            aria-controls={openType ? "menu-service-type" : undefined}
            aria-haspopup="true"
            onClick={handleTypeClick}
            variant="outlined"
          >
            {serviceTypeFilter === "" ? "فلترة حسب الخدمة" : serviceTypeFilter}
          </Button>
          <Menu
            id="menu-service-type"
            anchorEl={anchorType}
            open={openType}
            onClose={() => handleTypeClose(serviceTypeFilter)}
            disableScrollLock={true}
          >
            <MenuItem onClick={() => handleTypeClose("")}>الكل</MenuItem>
            <MenuItem onClick={() => handleTypeClose("painting")}>
              دهان
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("metalwork")}>
              حدادة
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("carpentry")}>
              نجارة
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("plumbing")}>
              سباكة
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("electricity")}>
              كهرباء
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("cleaning")}>
              تنظيف
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("decor")}>
              ديكورات
            </MenuItem>
            <MenuItem onClick={() => handleTypeClose("other")}>أخرى</MenuItem>
          </Menu>
        </div>

        {/* الكروت */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <p>جاري تحميل الخدمات...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : filteredServices.length === 0 ? (
            <p>لا توجد خدمات بهذا النوع.</p>
          ) : (
            filteredServices.map((service) => (
              <div
                className="cursor-pointer max-w-sm bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
                key={service._id}
                onClick={() =>
                  handleButtonClick(service.serviceType, service._id)
                }
              >
                <div className="relative">
                  <img
                    src={`image/${service.serviceType}.jpg`}
                    onError={(e) => (e.target.src = "image/default.jpg")}
                    className="w-full h-48 object-cover"
                    alt={service.serviceType}
                  />
                  <div className="absolute bottom-0 right-0 bg-blue-600 text-white text-sm px-3 py-1 rounded-tl-lg">
                    {service.status === "نشط" ? "متاحة الآن" : "غير متاحة"}
                  </div>
                </div>
                <div className="p-4 space-y-2" dir="rtl">
                  <h2 className="text-xl font-bold text-gray-800">
                    {translateType(service.serviceType)}
                  </h2>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* البوب أب */}
        <ServicePopup
          serviceType={serviceType}
          serviceKind={serviceId}
          show={showPopup}
          onClose={() => setShowPopup(false)}
        />
      </div>
      <Footer />
    </div>
  );
}

export default Service;
