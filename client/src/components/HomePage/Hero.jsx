// import React from "react";

// function Hero() {
//   return (
//     <div
//       dir="rtl"
//       className=" flex flex-col items-center justify-center bg-[url('/image/hero3.jpg')] bg-no-repeat bg-cover bg-center min-h-[900px]"
//     >
//       <div>
//         <h1 className="text-white text-4xl">أعثر على منزلك المفضل</h1>
//         <div className="max-w-md mx-auto mt-10">
//           <form className="flex items-center rounded-full shadow-md bg-white overflow-hidden">
//             <input
//               type="text"
//               placeholder="بيع او ايجار"
//               className="w-100 flex-grow px-6 py-3 outline-none text-right text-gray-700 placeholder-gray-400"
//             />
//             <button
//               type="submit"
//               className="bg-[#314A69] cursor-pointer text-white px-5 py-3 hover:bg-blue-700 transition-colors duration-300"
//             >
//               🔍
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Hero;

import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";

const images = [
  "../../../image/hero/دمشق-Damascus.jpeg",
  "../../../image/Damascus.jpeg",
  "../../../image/hero/Francois J_ Interiors.jpeg",
  "../../../image/hero/Damascus.jpeg",
  "../../../image/hero/Omayyad square.jpeg",
  "../../../image/download1.jpeg",
  "../../../image/hero/syria.jpeg",
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      dir="rtl"
      className="relative w-full h-[90vh] md:h-screen flex items-center justify-center overflow-hidden"
    >
      {/* خلفية متغيرة */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${images[currentIndex]})` }}
      />

      {/* تدرج فوق الصورة */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/20 z-0" />

      {/* المحتوى */}
      <div className="relative z-10 text-white text-center px-6 w-full max-w-2xl">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-relaxed">
          من هنا يبدأ الاستقرار!
        </h1>
        <p className="text-sm md:text-lg text-gray-200">
          منساعدك تلاقي بيتك أو خدمتك بسوريا بسهولة.
        </p>

        {/* شريط البحث */}
        <form className="flex items-center bg-white rounded-full shadow-lg overflow-hidden max-w-xl mx-auto mt-8">
          <input
            type="text"
            placeholder="ابحث عن شقة، مكتب، أو حتى خدمة..."
            className="w-full px-5 py-3 text-gray-700 placeholder-gray-400 text-right focus:outline-none"
          />
          <button
            type="submit"
            className="text-[#314A69] hover:text-[#1f2937] p-3 transition duration-300 flex items-center justify-center"
          >
            <Search size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
