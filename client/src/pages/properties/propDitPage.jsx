import React, { useRef, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import Footer from "../../components/Footer";
import Header from "../../components/Header";
const URL = "http://localhost:5300";

import houseImg from "../../assets/house.jpg";
import gardenImg from "../../assets/garden.jpg";
import livingRoomImg from "../../assets/living-room.jpg";
import bedroomImg from "../../assets/bedroom.jpg";
import kitchenImg from "../../assets/kitchen.jpg";
import { toast } from "react-toastify";

const ApartmentDetails = () => {
  const { id } = useParams(); // جلب الـ id من الرابط
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [apartment, setApartment] = useState(null); // بيانات العقار
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // جلب بيانات العقار من API
  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchApartment = async () => {
      try {
        setLoading(true);
        setError(null);
        // عدّل الرابط ليناسب API الباكيند عندك
        const response = await axios.get(`${URL}/properties/${id}`);
        setApartment(response.data);
      } catch (err) {
        setError(`فشل في جلب بيانات العقار. ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchApartment();
  }, [id]);

  // تحديث السلايدر لو البيانات جاهزة
  useEffect(() => {
    if (swiperRef.current?.swiper) {
      const swiper = swiperRef.current.swiper;
      const onSlideChange = () => setActiveIndex(swiper.realIndex);
      swiper.on("slideChange", onSlideChange);
      return () => swiper.off("slideChange", onSlideChange);
    }
  }, [apartment]);

  const handleSendRequest = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("يرجى تسجيل الدخول أولاً.");
        return;
      }

      await axios.post(
        `${URL}/property/requests/client-request`,
        {
          propertyId: id, // من useParams
          message: "أنا مهتم بهذا العقار. الرجاء التواصل معي.",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("تم إرسال طلبك بنجاح. سيتم التواصل معك قريباً.");
    } catch (error) {
      console.error("فشل إرسال الطلب:", error);
      toast.error("حدث خطأ أثناء إرسال الطلب.");
    }
  };

  // وظيفة للانتقال إلى صورة معينة بالسلايدر
  const goToSlide = (index) => {
    swiperRef.current?.swiper?.slideToLoop(index);
  };

  // أثناء التحميل أو الخطأ
  if (loading) return <p className="text-center py-20">جاري التحميل...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;
  if (!apartment) return <p className="text-center py-20">العقار غير موجود.</p>;

  // الصور (افترض عندك مصفوفة صور في البيانات)
  // const apartmentImages = apartment.images?.length
  //   ? apartment.images.map((img, i) => ({ id: i, main: img, thumb: img }))
  //   : [];

  const apartmentImages =
    Array.isArray(apartment.images) && apartment.images.length > 0
      ? apartment.images.map((img, i) => ({ id: i, main: img, thumb: img }))
      : [
          { id: 0, main: houseImg, thumb: houseImg },
          { id: 1, main: livingRoomImg, thumb: livingRoomImg },
          { id: 2, main: bedroomImg, thumb: bedroomImg },
          { id: 3, main: kitchenImg, thumb: kitchenImg },
          { id: 4, main: gardenImg, thumb: gardenImg },
        ];

  return (
    <div>
      <Header />
      <br />
      <br />
      <br />
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8" dir="rtl">
        {/* 📸 سلايدر */}
        {apartmentImages.length > 0 ? (
          <div className="relative h-96 sm:h-[450px] lg:h-[500px] mb-10 rounded-xl shadow-lg overflow-hidden">
            <Swiper
              ref={swiperRef}
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1.5}
              centeredSlides
              loop={apartmentImages.length > 2}
              navigation={{
                nextEl: ".custom-swiper-next",
                prevEl: ".custom-swiper-prev",
              }}
              className="h-full"
            >
              {apartmentImages.map((image) => (
                <SwiperSlide key={image.id}>
                  {({ isActive }) => (
                    <div
                      className={`h-full flex items-center justify-center transition duration-300 ${
                        isActive ? "scale-105 z-10" : "scale-90 opacity-60"
                      }`}
                    >
                      <img
                        src={image.main}
                        alt={`صورة العقار ${image.id}`}
                        className="h-full w-full object-cover rounded-xl"
                      />
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>

            {/* أسهم التنقل */}
            <button className="custom-swiper-next absolute left-4 top-1/2 -translate-y-1/2 z-20 group">
              <svg
                className="w-10 h-10 text-blue-600 group-hover:text-blue-800 transition"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button className="custom-swiper-prev absolute right-4 top-1/2 -translate-y-1/2 z-20 group">
              <svg
                className="w-10 h-10 text-blue-600 group-hover:text-blue-800 transition"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        ) : (
          <p className="mb-10 text-center text-gray-500">لا توجد صور للعقار</p>
        )}

        {/* 🖼️ صور مصغرة */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {apartmentImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => goToSlide(index)}
              className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition duration-200 ${
                activeIndex === index
                  ? "border-blue-500 shadow-md"
                  : "border-transparent hover:shadow-sm"
              }`}
            >
              <img
                src={image.thumb}
                alt={`صورة مصغرة العقار ${image.id}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* 📄 تفاصيل العقار */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md space-y-10">
          <div className="text-center sm:text-right">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {apartment.title}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              {apartment.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* معلومات أساسية */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                المعلومات الأساسية
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-gray-700">
                <li className="flex justify-between">
                  <span>السعر:</span>
                  <span>{apartment.price} ل.س</span>
                </li>
                <li className="flex justify-between">
                  <span>الموقع:</span>
                  <span>{apartment.location}</span>
                </li>
                <li className="flex justify-between">
                  <span>نوع العقار:</span>
                  <span>{apartment.category}</span>
                </li>
                <li className="flex justify-between">
                  <span>المساحة:</span>
                  <span>{apartment.details?.area} م²</span>
                </li>
              </ul>
            </div>

            {/* مواصفات */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                المواصفات
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-gray-700">
                <li className="flex justify-between">
                  <span>الطابق:</span>
                  <span>{apartment.details?.floor || "غير محدد"}</span>
                </li>
                <li className="flex justify-between">
                  <span>عدد الغرف:</span>
                  <span>{apartment.details?.rooms}</span>
                </li>
                <li className="flex justify-between">
                  <span>عمر العقار:</span>
                  <span>{apartment.details?.age} سنة</span>
                </li>
                <li className="flex justify-between">
                  <span>التوجه:</span>
                  <span>{apartment.details?.directions}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* مزايا إضافية */}
          {apartment.details?.amenities?.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                مزايا إضافية
              </h2>
              <div className="flex flex-wrap gap-3">
                {apartment.details.amenities.map((item, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* مرافق قريبة */}
          {apartment.nearbyFacilities?.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                المرافق القريبة
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-gray-700">
                {apartment.nearbyFacilities.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ☎️ التواصل */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              للتواصل والاستفسار
            </h3>
            <button
              onClick={handleSendRequest}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm sm:text-base py-2 px-6 rounded-full shadow-md transition-all hover:scale-105"
            >
              اتصل الآن
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ApartmentDetails;
