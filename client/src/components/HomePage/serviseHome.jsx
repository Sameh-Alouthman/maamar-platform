import React, { useEffect, useState } from "react";
import axios from "axios";
import { Paintbrush, HardHat, Hammer, Droplets, Zap, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ServicePopup } from "../ServicePopup";


const serviceIcons = {
  painting: <Paintbrush size={36} />,
  metalwork: <HardHat size={36} />,
  carpentry: <Hammer size={36} />,
  plumbing: <Droplets size={36} />,
  electricity: <Zap size={36} />,
  other: <Plus size={36} />,
};

const serviceNames = {
  painting: "الدهان",
  metalwork: "الحدادة",
  carpentry: "النجارة",
  plumbing: "التمديدات",
  electricity: "الكهرباء",
  other: "أخرى",
};

export default function ServicesRow() {
  const [services, setServices] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const initialCount = 4;
  const [showPopup, setShowPopup] = useState(false);
  const [serviceType, setServiceType] = useState("");
  const [serviceId, setServiceId] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    axios
      .get("http://localhost:5300/services")
      .then((res) => setServices(res.data))
      .catch((err) => console.error("فشل جلب الخدمات:", err));
  }, []);

  const displayedServices = showAll
    ? services
    : services.slice(0, initialCount);

  return (
    <section dir="rtl" className="px-20 py-8 max-w-full">
      <h2 className="text-3xl font-bold mb-6 text-[#314a69] text-right">
        الخدمات المنزلية:
      </h2>

      <div
        className="
          flex flex-wrap gap-6 justify-center mt-15
        "
      >
        {displayedServices.map((service) => (
          <div
            key={service._id}
            onClick={() => {
              setServiceType(service.serviceType);
              setServiceId(service._id);
              setShowPopup(true);
            }}
            className="
              w-52
              aspect-square
              sm:w-44 sm:h-44
              xs:w-36 xs:h-36
              rounded-full bg-gray-100
              flex flex-col items-center justify-center text-gray-700 shadow-md
              hover:bg-blue-100 hover:text-[#314a69] transition cursor-pointer
            "
            title={service.description}
          >
            <div className="text-4xl sm:text-3xl xs:text-2xl mb-2">
              {serviceIcons[service.serviceType] || serviceIcons.other}
            </div>
            <div className="text-[20px] sm:text-[18px] xs:text-[16px] font-medium text-center leading-tight">
              {serviceNames[service.serviceType] || "خدمة"}
            </div>
          </div>
        ))}
        <ServicePopup
          serviceType={serviceType}
          serviceKind={serviceId}
          show={showPopup}
          onClose={() => setShowPopup(false)}
        />

        {!showAll && services.length > initialCount && (
          <div
            onClick={() => navigate("/services")}
            className="
    w-52
    aspect-square
    sm:w-44 sm:h-44
    xs:w-36 xs:h-36
    rounded-full bg-blue-50
    flex flex-col items-center justify-center text-[#314a69] shadow-md
    hover:bg-blue-100 transition cursor-pointer
  "
          >
            <Plus size={28} className="mb-2" />
            <div className="text-[20px] sm:text-[18px] xs:text-[16px] font-semibold text-center">
              عرض المزيد
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
