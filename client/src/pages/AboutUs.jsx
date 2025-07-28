// AboutUsPage.jsx
import React from "react";
import { BoltIcon, BuildingOfficeIcon, Cog6ToothIcon, FireIcon } from '@heroicons/react/24/outline';
import { WrenchScrewdriverIcon } from '@heroicons/react/24/outline';
import { PaintBrushIcon } from '@heroicons/react/24/outline';
import { HomeIcon } from '@heroicons/react/24/outline';
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
const teamMembers = [
  {
    name: "محمد الزخ",
    role: "مطور الويب",
    img: "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    name: "رنيم مدور",
    role: "محللة البيانات",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "مهند حسن",
    role: "الاستشاري القانوني",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "سامح العثمان",
    role: "مصمم واجهة المستخدم",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

const customerReviews = [
  {
    name: "Olivia Hayes",
    date: "2023-08-15",
    text: "لقد حولت شركة معمار رؤيتنا إلى حقيقة بحرفية استثنائية واهتمام بالتفاصيل. كان فريقهم محترفًا وسريع الاستجابة ويسعدني العمل معه.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
  },
  {
    name: "Noah Thompson",
    date: "2023-07-22",
    text: "من البداية إلى النهاية، تجاوزت شركة معمار توقعاتنا. لقد ضمنت خبرتهم والتزامهم بالجودة عملية بناء سلسة ونتيجة نهائية مذهلة.",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 5,
  },
  {
    name: "Ava Mitchell",
    date: "2023-06-10",
    text: "لقد أُعجبنا بخبرة معمار وتفانيها. ورغم وجود بعض التحديات البسيطة، إلا أن فريقهم عالجها بسرعة وسلّمنا عقارًا رائعًا.",
    img: "https://randomuser.me/api/portraits/women/22.jpg",
    rating: 4,
  },
];

function Service({ icon, title, text }) {
  return (
    <div className="flex flex-col items-center bg-white p-4 rounded shadow text-center">
      <div className="text-blue-600 text-2xl mb-2">{icon}</div>
      <h3 className="font-semibold text-sm mb-1">{title}</h3>
      <p className="text-xs text-gray-600">{text}</p>
    </div>
  );
}

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 mt-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-sm ${i < count ? "text-yellow-400" : "text-gray-300"
            }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <div dir="rtl" className=" mx-auto  text-right font-sans">
      <Header />
      <br />
      <br />
      <br />
      <br />
      {/* عن شركتنا */}
      <section className="mb-10 mr-20">
        <h1 className="text-xl font-bold text-blue-700 mb-2">عن شركتنا</h1>
        <p className="text-sm text-gray-700">
          معمار هي شركة رائدة في مجال تقديم خدمات العقارات والإنشاءات، ملتزمة
          بتقديم جودة وقيمة استثنائية لعملائنا. بفضل تاريخنا الحافل بالمشاريع
          الناجحة والتزامنا بالابتكار، نسعى جاهدين لتجاوز التوقعات في كل
          مساعينا.
        </p>
      </section>

      {/* تاريخنا */}
      <section className="mb-6 mr-20">
        <h2 className="text-lg font-semibold text-blue-700 mb-1">تاريخنا</h2>
        <p className="text-sm text-gray-700">
          تأسست شركة معمار عام 2025، ونمت من شركة محلية صغيرة إلى شركة رائدة
          معترف بها وطنيًا في قطاع العقارات والإنشاءات...
        </p>
      </section>

      {/* مهمتنا */}
      <section className="mb-12 mr-20">
        <h2 className="text-lg font-semibold text-blue-700 mb-1">مهمتنا</h2>
        <p className="text-sm text-gray-700">
          في معمار، مهمتنا هي خلق مساحات مُلهمة ودائمة. نلتزم بتقديم حلول
          مبتكرة، والحفاظ على أعلى معايير الجودة، وبناء علاقات متينة...
        </p>
      </section>

      {/* فريقنا */}
      <section className="mb-14 text-center ">
        <h2 className="text-xl font-bold text-blue-700 mb-6">
          تعرف على فريقنا
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {teamMembers.map(({ name, role, img }) => (
            <div key={name} className="flex flex-col items-center w-36">
              <img
                src={img}
                alt={name}
                className="w-24 h-24 rounded-full object-cover mb-2"
              />
              <h3 className="text-sm font-bold text-gray-800">{name}</h3>
              <p className="text-xs text-gray-500">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* آراء العملاء */}
      <section className="mb-16">
        <h2 className="text-xl font-bold text-gray-800 mb-6 mr-20">
          آراء العملاء
        </h2>
        <div className="space-y-6">
          {customerReviews.map(({ name, date, text, img, rating }) => (
            <div
              key={name}
              className="mr-20 flex gap-4 bg-gray-50 p-4 rounded-md shadow-sm"
            >
              <img
                src={img}
                alt={name}
                className="w-12 h-12 rounded-full object-cover mt-1"
              />
              <div>
                <h3 className="text-sm font-bold text-gray-800">{name}</h3>
                <time className="text-xs text-gray-500">{date}</time>
                <Stars count={rating} />
                <p className="text-sm mt-1 text-gray-700">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* خدماتنا */}
      <section className="text-center p-20">
        <h2 className="text-xl font-bold text-blue-700 mb-3">خدماتنا</h2>
        <p className="text-sm text-gray-600 mb-8">
          يعتبر قطاع البناء أحد المصادر الرئيسية للاقتصاد الوطني وتنمية الدولة.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <Service
            icon={<WrenchScrewdriverIcon className="h-6 w-6 text-amber-700" />}
            title="تجديد"
            text="تحسين هيكل مكسور أو تالف أو قديم."
          />
          <Service
            icon={<BuildingOfficeIcon className="h-6 w-6 text-gray-800" />}
            title="تسقيف معدني"
            text="نستخدم مانع تسرب معدني حديث."
          />
          <Service
            icon={<BoltIcon className="h-6 w-6 text-yellow-500 " />}
            title="كهربائي"
            text="نربط الكهرباء بالمنازل بشكل كامل."
          />
          <Service
            icon={<WrenchScrewdriverIcon className="h-6 w-6 text-blue-600" />}
            title="السباكة"
            text="السباكة تنقل السوائل باستخدام الأنابيب."
          />
          <Service
            icon={<PaintBrushIcon className="h-6 w-6 text-red-500" />}
            title="دهان"
            text="خدمة الدهان والتشطيبات للمنازل."
          />
          <Service
            icon={<HomeIcon className="h-6 w-6 text-green-600" />}
            title="وسيط عقاري"
            text="بيع وشراء لتسهيل الأمور بين الأطراف."
          />
        </div>
      </section>
      <Footer />
    </div>
  );
}
