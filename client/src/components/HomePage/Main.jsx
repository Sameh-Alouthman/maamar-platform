import React from "react";
import { HomeModernIcon } from "@heroicons/react/24/solid";
import { WrenchScrewdriverIcon } from "@heroicons/react/24/solid";

function Main() {
  return (
    <div
      dir="rtl"
      className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-12 px-6"
    >
      {/* البطاقة الأولى: العقارات */}
      <div className="bg-white shadow-lg hover:shadow-xl rounded-2xl p-8 flex flex-col items-center text-center transition duration-300">
        <div className="bg-[#e6eef5] text-[#314a69] rounded-full p-4 mb-4">
          <HomeModernIcon className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">العقارات</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          ابحث عن شقق ومنازل وعقارات تجارية للبيع أو للإيجار بكل سهولة عبر
          منصتنا.
        </p>
        <a
          href="/properties"
          className="bg-[#314a69] hover:bg-blue-800 text-white px-6 py-2 rounded-full font-medium transition"
        >
          تصفح العقارات
        </a>
      </div>

      {/* البطاقة الثانية: الخدمات */}
      <div className="bg-white shadow-lg hover:shadow-xl rounded-2xl p-8 flex flex-col items-center text-center transition duration-300">
        <div className="bg-[#e6eef5] text-[#314a69] rounded-full p-4 mb-4">
          <WrenchScrewdriverIcon className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          الخدمات المنزلية
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          احصل على خدمات السباكة والكهرباء والتنظيف وغيرها بسهولة وسرعة من خلال
          منصتنا المتخصصة.
        </p>
        <a
          href="/services"
          className="bg-[#314a69] hover:bg-blue-800 text-white px-6 py-2 rounded-full font-medium transition"
        >
          تصفح الخدمات
        </a>
      </div>
    </div>
  );
}

export default Main;
