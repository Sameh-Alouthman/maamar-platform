import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import placeholderImg from "../../assets/house.jpg";

function Properties() {
  const [properties, setProperties] = useState([
    {
      _id: 1,
      title: "شقة فاخرة في المزة",
      description: "شقة مفروشة بالكامل قريبة من جميع الخدمات.",
      price: 95000,
      location: "دمشق - المزة",
      category: "apartment",
      type: "sale",
      images: ["image/hero3.jpg"],
      sellerId: "60f7c0b2e8152a3abc000001",
      status: "approved",
      details: {
        size: 110,
        rooms: 3,
        bathrooms: 2,
        furnished: true,
        amenities: [],
        age: 5,
        directions: "شمالي",
      },
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [categoryFilter, setCategoryFilter] = useState("");
  const [kindFilter, setKindFilter] = useState("");

  const [anchorCategory, setAnchorCategory] = useState(null);
  const openCategory = Boolean(anchorCategory);
  const handleCategoryClick = (event) => {
    setAnchorCategory(event.currentTarget);
  };
  const handleCategoryClose = (value) => {
    setCategoryFilter(value);
    setAnchorCategory(null);
  };

  const [anchorKind, setAnchorKind] = useState(null);
  const openKind = Boolean(anchorKind);
  const handleKindClick = (event) => {
    setAnchorKind(event.currentTarget);
  };
  const handleKindClose = (value) => {
    setKindFilter(value);
    setAnchorKind(null);
  };

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { status: "approved" }; // ← هذا أهم تعديل لضمان ظهور العقارات الموافق عليها فقط
        if (categoryFilter) params.type = categoryFilter;
        if (kindFilter) params.category = kindFilter;

        const response = await axios.get("http://localhost:5300/properties", {
          params,
        });
        setProperties(response.data);
      } catch (err) {
        setError("فشل في جلب العقارات");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [categoryFilter, kindFilter]);

  return (
    <div>
      <Header />
      <div
        dir="rtl"
        className="container mx-auto px-4 md:px-8 lg:px-20 py-8 min-h-200"
      >
        <div className="flex justify-between flex-wrap gap-4 mb-8 items-start">
          <h1 className="text-2xl font-bold text-gray-800">كل العقارات</h1>

          {/* الفلاتر */}
          <div className="flex flex-col md:flex-row gap-4">
            <div>
              <Button
                variant="outlined"
                onClick={handleCategoryClick}
                endIcon={<KeyboardArrowDownIcon />}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition"
              >
                {categoryFilter === ""
                  ? "نوع العرض"
                  : categoryFilter === "rent"
                  ? "إيجار"
                  : "بيع"}
              </Button>
              <Menu
                id="menu-category"
                anchorEl={anchorCategory}
                open={openCategory}
                onClose={() => handleCategoryClose(categoryFilter)}
                disableScrollLock={true}
              >
                <MenuItem onClick={() => handleCategoryClose("")}>
                  الكل
                </MenuItem>
                <MenuItem onClick={() => handleCategoryClose("rent")}>
                  إيجار
                </MenuItem>
                <MenuItem onClick={() => handleCategoryClose("sale")}>
                  بيع
                </MenuItem>
              </Menu>
            </div>

            <div>
              <Button
                variant="outlined"
                onClick={handleKindClick}
                endIcon={<KeyboardArrowDownIcon />}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition"
              >
                {kindFilter === ""
                  ? "نوع العقار"
                  : kindFilter === "apartment"
                  ? "شقة"
                  : kindFilter === "office"
                  ? "مكتب"
                  : "منزل"}
              </Button>

              <Menu
                id="menu-kind"
                anchorEl={anchorKind}
                open={openKind}
                onClose={() => handleKindClose(kindFilter)}
                disableScrollLock={true}
              >
                <MenuItem onClick={() => handleKindClose("")}>الكل</MenuItem>
                <MenuItem onClick={() => handleKindClose("apartment")}>
                  شقة
                </MenuItem>
                <MenuItem onClick={() => handleKindClose("office")}>
                  مكتب
                </MenuItem>
                <MenuItem onClick={() => handleKindClose("house")}>
                  منزل
                </MenuItem>
              </Menu>
            </div>
          </div>
        </div>

        {/* عرض حالة التحميل */}
        {loading && (
          <p className="text-center text-gray-500 text-lg my-10">
            جارٍ التحميل...
          </p>
        )}

        {/* عرض الخطأ */}
        {error && (
          <p className="text-center text-red-600 font-semibold my-10">
            {error}
          </p>
        )}

        {/* عرض العقارات فقط إذا ما في تحميل ولا خطأ */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.length === 0 && (
              <p className="text-center text-gray-500 col-span-full">
                لا توجد عقارات لعرضها
              </p>
            )}
            {properties.map((property) => (
              <Link to={`/propdetails/${property._id}`} key={property._id}>
                <div className="cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-[1.02] hover:shadow-xl">
                  <div className="relative">
                    <img
                      // src={
                      //   property.images && property.images.length > 0
                      //     ? property.images[0]
                      //     : placeholderImg
                      // }
                      src={
                        property.images &&
                        property.images.length > 0 &&
                        property.images[0]
                          ? property.images[0]
                          : placeholderImg
                      }
                      loading="lazy"
                      className="w-full h-48 object-cover"
                      alt={property.title}
                    />
                    <div className="absolute bottom-0 right-0 bg-blue-600 text-white text-sm px-3 py-1 rounded-tl-lg">
                      {property.type === "rent"
                        ? `${property.price} ل.س / شهر`
                        : `${property.price} ل.س`}
                    </div>
                  </div>
                  <div className="p-4 space-y-2" dir="rtl">
                    <h2 className="text-xl font-bold text-gray-800">
                      {property.title}
                    </h2>
                    <p className="text-gray-500 text-sm">{property.location}</p>
                    <div className="flex justify-between text-sm text-gray-600 pt-2 border-t border-gray-200">
                      <span className="flex items-center gap-1">
                        🏢 {property.category}
                      </span>
                      <span className="flex items-center gap-1">
                        📐 {property.details.area} م²
                      </span>
                      <span className="flex items-center gap-1">
                        🛏️ {property.details.rooms} غرف
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Properties;
