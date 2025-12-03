import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import menuData from "../data/menu";

export default function Header() {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(-1);
  const [sticky, setSticky] = useState(false);

  const navbarToggleHandler = () => setNavbarOpen((v) => !v);
  const handleSubmenu = (index) =>
    setOpenIndex((v) => (v === index ? -1 : index));

  useEffect(() => {
    const handleStickyMenu = () => setSticky(window.scrollY >= 80);
    window.addEventListener("scroll", handleStickyMenu);
    return () => window.removeEventListener("scroll", handleStickyMenu);
  }, []);

  const baseLink = ({ isActive }) =>
    `text-md font-light transition-colors ${
      isActive ? "text-white" : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 z-50 bg-black w-full transition-all duration-300 ${
        sticky ? "shadow-lg" : ""
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/10 via-black to-black opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <NavLink to="/" className="inline-block">
              <img
                src="/src/assets/images/logo/logo-1.png"
                alt="Knot Networks"
                className="h-10 w-auto max-w-[150px]" // ✅ prevent full width
              />
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuData.map((item, idx) => {
              if (item.submenu) {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.id} className="relative">
                    <button 
                      className="text-md py-3 font-light text-gray-300 hover:text-white inline-flex items-center gap-1"
                      onClick={() => handleSubmenu(idx)}
                    >
                      {item.title}
                      <svg
                        className={`w-3.5 h-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    {isOpen && (
                      <div className="absolute left-0 top-full mt-2">
                        <div className="min-w-64 rounded-lg border border-gray-700 bg-gray-900 shadow-lg p-2">
                          {item.submenu.map((sub) => (
                            <NavLink
                              key={sub.id}
                              to={sub.path}
                              className={({ isActive }) =>
                                `block px-3 py-2 rounded-md ${
                                  isActive
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                }`
                              }
                              onClick={() => setOpenIndex(-1)}
                            >
                              {sub.title}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={baseLink}
                  end={item.path === "/"}
                >
                  {item.title}
                </NavLink>
              );
            })}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* <NavLink
              to="/kyc"
              className="text-xs border border-gray-600 rounded-md px-3 py-1.5 hover:bg-gray-800 transition-all text-white font-light"
            >
              Kyc Now
            </NavLink> */}
            <NavLink
              to="/login"
              className="text-xs bg-indigo-600 border border-indigo-600 rounded-md px-3 py-1.5 hover:bg-indigo-700 transition-all text-white font-light"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/register"
              className="text-xs border border-indigo-600 rounded-md px-3 py-1.5 hover:bg-indigo-700 hover:text-white transition-all text-indigo-400 font-light"
            >
              Sign Up
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-gray-600 text-white"
            onClick={navbarToggleHandler}
            aria-label="Toggle Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {navbarOpen && (
          <div className="md:hidden mt-3 border border-gray-700 rounded-lg p-2 bg-gray-900 shadow-sm">
            {menuData.map((item, idx) => {
              if (item.submenu) {
                const open = openIndex === idx;
                return (
                  <div
                    key={item.id}
                    className="border-b last:border-b-0 border-gray-700"
                  >
                    <button
                      onClick={() => handleSubmenu(idx)}
                      className="w-full flex items-center justify-between px-2 py-2 text-left text-gray-300 text-xs"
                    >
                      <span>{item.title}</span>
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                    {open && (
                      <div className="px-2 pb-2">
                        {item.submenu.map((sub) => (
                          <NavLink
                            key={sub.id}
                            to={sub.path}
                            className={({ isActive }) =>
                              `block px-3 py-2 rounded-md text-xs ${
                                isActive
                                  ? "bg-gray-800 text-white"
                                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
                              }`
                            }
                          >
                            {sub.title}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-xs ${
                      isActive
                        ? "bg-gray-800 text-white"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`
                  }
                  end={item.path === "/"}
                >
                  {item.title}
                </NavLink>
              );
            })}

            {/* Mobile Buttons */}
            {/* <NavLink
              to="/kyc"
              className="mt-1 inline-flex items-center justify-center w-full rounded-md border border-gray-600 text-white px-3 py-2 hover:bg-gray-800 text-xs"
            >
              Kyc Now
            </NavLink> */}
            <NavLink
              to="/login"
              className="mt-1 inline-flex items-center justify-center w-full rounded-md bg-indigo-600 border border-indigo-600 text-white px-3 py-2 hover:bg-indigo-700 text-xs"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/register"
              className="mt-1 inline-flex items-center justify-center w-full rounded-md border border-indigo-600 text-indigo-400 px-3 py-2 hover:bg-indigo-700 hover:text-white text-xs"
            >
              Sign Up
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}
