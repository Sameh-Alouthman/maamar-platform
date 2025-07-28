import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react"; // أيقونة موقع بسيطة

function RealEstate() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const translateType = {
    sale: "للبيع",
    rent: "للإيجار",
  };

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await fetch("http://localhost:5300/properties");
        if (!res.ok) throw new Error("فشل في تحميل العقارات.");
        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error("خطأ في تحميل العقارات:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const featuredProperties = properties.slice(0, 4);

  return (
    <div dir="rtl" className="px-6 mb-12 max-w-7xl mx-auto">
      {/* العنوان وزر المزيد */}
      <div className="flex items-center justify-between mb-8 px-2">
        <h1 className="text-3xl font-bold text-[#314A69]">أحدث العقارات:</h1>
        <Link
          to="/properties"
          className="text-sm text-blue-800 hover:underline hover:text-blue-900 transition"
        >
          المزيد &rarr;
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500 px-2">جاري تحميل العقارات...</p>
      ) : featuredProperties.length === 0 ? (
        <p className="text-gray-500 px-2">لا توجد عقارات متاحة حالياً.</p>
      ) : (
        <>
          {/* عرض سطح المكتب */}
          <div className="hidden lg:grid grid-cols-4 gap-6 px-2">
            {featuredProperties.map((property) => (
              <div
                key={property._id}
                className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
                onClick={() => navigate(`/propdetails/${property._id}`)}
              >
                <div className="relative">
                  <img
                    src={property.image || "/image/hero3.jpg"}
                    alt={property.title || "صورة العقار"}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-0 left-0 bg-[#314A69] text-white text-xs px-2 py-1 rounded-br-lg">
                    {translateType[property.type] || "نوع غير معروف"}
                  </div>
                  <div className="absolute bottom-0 right-0 bg-[#1eb57b] text-white text-sm px-3 py-1 rounded-tl-lg">
                    {property.price
                      ? `${property.price} ل.س`
                      : "السعر غير محدد"}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                    {property.title || "عنوان العقار"}
                  </h2>
                  <div className="flex items-center text-gray-500 text-sm gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location || "الموقع غير محدد"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* عرض الجوال والتابلت - سلايدر أفقي */}
          <div
            className="lg:hidden flex gap-5 overflow-x-auto px-2 pb-2 snap-x snap-mandatory"
            style={{
              scrollbarWidth: "none", // Firefox
              msOverflowStyle: "none", // IE 10+
            }}
          >
            {featuredProperties.map((property) => (
              <div
                key={property._id}
                className="min-w-[280px] bg-white rounded-xl shadow-md overflow-hidden cursor-pointer snap-start transition transform hover:scale-105"
                onClick={() => navigate(`/propdetails/${property._id}`)}
              >
                <div className="relative">
                  <img
                    src={property.image || "/image/hero3.jpg"}
                    alt={property.title || "صورة العقار"}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-0 left-0 bg-[#314A69] text-white text-xs px-2 py-1 rounded-br-lg">
                    {translateType[property.type] || "نوع غير معروف"}
                  </div>
                  <div className="absolute bottom-0 right-0 bg-[#1eb57b] text-white text-sm px-3 py-1 rounded-tl-lg">
                    {property.price
                      ? `${property.price} ل.س`
                      : "السعر غير محدد"}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                    {property.title || "عنوان العقار"}
                  </h2>
                  <div className="flex items-center text-gray-500 text-sm gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location || "الموقع غير محدد"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default RealEstate;
