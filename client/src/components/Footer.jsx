// import React from "react";

// const Footer = () => {
//   return (
//     <div
//       dir="rtl"
//       className=" p-10 flex justify-around gap-8 bg-[#314A69] text-white"
//     >
//       {/* Platform Description */}
//       <div className="flex flex-col ">
//         <div className="flex items-center mb-3">
//           <img width={50} height={50} src="/image/logoWhite.png" alt="" />
//           <h2 className="text-xl font-semibold self ">معمار</h2>
//         </div>
//         <p className="w-150">
//           منصة الكترونية سورية متخصصة في تأجير وبيع العقارات وتقديم الخدمات
//           المنزلية توفر لك أفضل الحلول للعثور على العقار المناسب أو الخدمة
//           المطلوبة.
//         </p>
//       </div>

//       {/* Quick Links */}
//       <div>
//         <h2 className="text-xl font-semibold mb-4">روابط سريعة</h2>
//         <ul className="space-y-2">
//           <li>
//             <a href="/" className="hover:underline">
//               الصفحة الرئيسية
//             </a>
//           </li>
//           <li>
//             <a href="/properties" className="hover:underline">
//               العقارات
//             </a>
//           </li>
//           <li>
//             <a href="/services" className="hover:underline">
//               الخدمات المنزلية
//             </a>
//           </li>
//           <li>
//             <a href="/about" className="hover:underline">
//               عن الشركة
//             </a>
//           </li>
//           <li>
//             <a href="/login" className="hover:underline">
//               تسجيل الدخول
//             </a>
//           </li>
//         </ul>
//       </div>

//       {/* Contact Information */}
//       <div>
//         <h2 className="text-xl font-semibold mb-4">معلومات التواصل</h2>
//         <p>📞 +963-960-965-214</p>
//         <p>📧 me3mar@gmail.com</p>
//         <p>📍 دمشق، سوريا</p>
//       </div>
//     </div>
//   );
// };

// export default Footer;

import React from "react";

const Footer = () => {
  return (
    <footer dir="rtl" className="bg-[#314A69] text-white px-8 py-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:justify-between gap-10">
        {/* قسم نبذة عن الشركة */}
        <div className="sm:w-1/3">
          <div className="flex items-center gap-3 mb-4">
            <img src="/image/logoWhite.png" alt="معمار" className="w-12 h-12" />
            <h2 className="text-2xl font-semibold">معمار</h2>
          </div>
          <p className="text-sm leading-relaxed">
            منصة إلكترونية سورية متخصصة في تأجير وبيع العقارات وتقديم الخدمات
            المنزلية. هدفنا توفير أفضل الحلول لتلبية احتياجاتك العقارية والخدمية
            بسهولة.
          </p>
        </div>

        {/* قسم الروابط السريعة - يختفي في الشاشات الصغيرة */}
        <div className="sm:w-1/4 hidden sm:block">
          <h3 className="text-xl font-semibold mb-6 border-b border-white/40 pb-2">
            روابط سريعة
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="hover:text-pink-400 transition-colors">
                الصفحة الرئيسية
              </a>
            </li>
            <li>
              <a
                href="/properties"
                className="hover:text-pink-400 transition-colors"
              >
                العقارات
              </a>
            </li>
            <li>
              <a
                href="/services"
                className="hover:text-pink-400 transition-colors"
              >
                الخدمات المنزلية
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-pink-400 transition-colors"
              >
                عن الشركة
              </a>
            </li>
            <li>
              <a
                href="/login"
                className="hover:text-pink-400 transition-colors"
              >
                تسجيل الدخول
              </a>
            </li>
          </ul>
        </div>

        {/* قسم معلومات التواصل */}
        <div className="sm:w-1/3">
          <h3 className="text-xl font-semibold mb-6 border-b border-white/40 pb-2">
            معلومات التواصل
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              📞{" "}
              <a
                href="tel:+963960965214"
                className="hover:text-pink-400 transition-colors"
              >
                +963-960-965-214
              </a>
            </li>
            <li>
              📧{" "}
              <a
                href="mailto:me3mar@gmail.com"
                className="hover:text-pink-400 transition-colors"
              >
                me3mar@gmail.com
              </a>
            </li>
            <li>📍 دمشق، سوريا</li>
          </ul>
        </div>
      </div>

      <div className="text-center mt-10 text-xs text-white/70">
        &copy; 2025 معمار. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
};

export default Footer;
