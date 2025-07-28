import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Header() {
  const [login, setLogin] = useState(true);
  const [role, setRole] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  useEffect(() => {
    if (!token) {
      setLogin(true);
      setRole("");
      return;
    }

    axios
      .get("http://localhost:5300/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setRole(res.data.role || "");
        setLogin(false);
      })
      .catch((err) => {
        console.error("فشل في جلب بيانات المستخدم:", err);
        setLogin(true);
        setRole("");
      });
  }, [token]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };

    if (isHome) {
      window.addEventListener("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHome]);

  const headerBg =
    isHome && !scrolled ? "bg-transparent" : "bg-[#314A69] shadow";
  const navBg = isHome && !scrolled ? "bg-transparent" : "bg-[#314A69]";
  const linkTextColor = "text-white hover:text-blue-400";

  return (
    <header
      dir="rtl"
      className={`fixed top-0 w-full transition-colors z-100 duration-300 ${headerBg}`}
      style={{ padding: "1rem 3rem" }}
    >
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/image/logoWhite.png"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <h2 className="text-xl font-bold text-white">معمار</h2>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        {/* Navigation */}
        <nav
          className={`
            fixed top-0 left-0 h-full w-64 ${navBg} p-6 pt-20
            transform transition-transform duration-300 ease-in-out
            md:static md:flex md:flex-row md:items-center md:w-auto md:p-0 md:pt-0
            ${menuOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0
          `}
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-4 left-4 text-white md:hidden"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <ul className="flex flex-col md:flex-row md:gap-8 font-medium">
            {[
              { label: "الصفحة الرئيسية", to: "/" },
              { label: "العقارات", to: "/properties" },
              { label: "الخدمات المنزلية", to: "/services" },
              { label: "عن الشركة", to: "/about" },
            ].map((item) => (
              <li
                key={item.to}
                className="py-2 md:py-0 text-center border-b border-gray-700 md:border-none"
              >
                <Link
                  to={item.to}
                  className={`block ${linkTextColor}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {!login && role !== "client" && (
              <li className="py-2 md:py-0 text-center border-b border-gray-700 md:border-none">
                <Link
                  to={
                    role === "admin"
                      ? "/AdminDashPage"
                      : role === "seller"
                      ? "/salesDashPage"
                      : role === "serviceProvider"
                      ? "/ProviderDashPage"
                      : "/dashboard"
                  }
                  className={`block ${linkTextColor}`}
                  onClick={() => setMenuOpen(false)}
                >
                  لوحة التحكم
                </Link>
              </li>
            )}

            {!login && (
              <li className="py-4 md:hidden text-center border-b border-gray-700">
                <Link
                  to="/profile"
                  className="flex items-center justify-center gap-2"
                  onClick={() => setMenuOpen(false)}
                >
                  <img
                    src={"/image/avatar.png"}
                    alt="الصورة الشخصية"
                    className="w-10 h-10 rounded-full object-cover border-2 border-white"
                  />
                  <span>البروفايل</span>
                </Link>
              </li>
            )}

            {login && (
              <li className="py-4 md:hidden text-center border-b border-gray-700">
                <Link
                  to="/login"
                  className={`block ${linkTextColor}`}
                  onClick={() => setMenuOpen(false)}
                >
                  تسجيل الدخول
                </Link>
              </li>
            )}
          </ul>
        </nav>

        {/* Profile & Logout */}
        <div className="hidden md:flex items-center gap-4">
          {!login ? (
            <>
              <Link to="/profile">
                <img
                  src="/image/avatar.png"
                  alt="الصورة الشخصية"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white hover:border-blue-400 transition"
                />
              </Link>
              <button
                onClick={handleLogout}
                className="text-white px-4 cursor-pointer hover:text-blue-400"
              >
                تسجيل الخروج
              </button>
            </>
          ) : (
            <Link to="/login">
              <button className="text-white px-4 cursor-pointer hover:text-blue-400">
                تسجيل الدخول
              </button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
