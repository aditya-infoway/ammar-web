import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom"; // Dynamic route tracking
import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation(); // Hook to fetch current route

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Manufacturing", href: "/manufacturing" },
    // { label: "Service", href: "/service" },
    { label: "Certificates", href: "/certificates" },
    { label: "Career", href: "/career" },
    { label: "Contact US", href: "/contact" },
  ];

  // Helper function to dynamically check if link path matches active URL path
  const isActive = (href) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  // Monitor scroll sequence to apply custom sticky dynamics
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      className={`w-full sticky top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
        isScrolled 
          ? " pt-3 pb-3 md:pt-4 md:pb-4" 
          : "bg-white pt-6 md:pt-10 pb-0"
      } px-4 md:px-12`}
    >
      {/* Top Vertical Hanging Bars - Automatically hidden smoothly when scrolled */}
      <div className={`hidden md:block absolute top-0 left-32 w-[3px] bg-[#0257A8] transition-all duration-300 ${isScrolled ? "h-0 opacity-0" : "h-14 opacity-100"}`} />
      <div className={`hidden md:block absolute top-0 right-28 w-[3px] bg-[#0257A8] transition-all duration-300 ${isScrolled ? "h-0 opacity-0" : "h-10 opacity-100"}`} />

      {/* Main Navbar Container */}
      <div className="relative flex items-center justify-between h-20 md:h-24 pl-3 pr-4 md:pr-8 bg-[#0257A8] rounded-full shadow-md z-50">

        {/* Left Side: Logo Frame */}
        <a href="/" className="flex-shrink-0 z-50">
          <div className="flex items-center justify-center w-[68px] h-[68px] md:w-[84px] md:h-[84px] bg-white border-[3px] border-[#E15f2B] rounded-full shadow-inner overflow-hidden">
            <img
              src={logo}
              alt="Amaar Mechtech Logo"
              className="w-[50px] h-[55px] md:w-[65px] md:h-[70px] object-contain"
            />
          </div>
        </a>

        {/* Center: Desktop/iPad Navigation Links */}
        <ul className="hidden xl:flex items-center justify-center flex-grow gap-6 px-2">
          {navLinks.map((link, idx) => {
            const linkActive = isActive(link.href);
            return (
              <li key={idx}>
                <a
                  href={link.href}
                  className={`${
                    linkActive ? "text-[#E15f2B]" : "text-white hover:text-[#E15f2B]"
                  } text-xs font-black uppercase tracking-widest transition-colors duration-200`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Side: Contact Action Set & Toggle Controls */}
        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0 z-50">

          {/* Quick Call Button */}
          <a
            href="tel:+919099019483"
            className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 text-white border border-white/40 rounded-full transition-all duration-200 hover:bg-[#E15f2B] hover:border-[#E15f2B]"
            aria-label="Call"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-[14px] h-[14px] md:w-[16px] md:h-[16px]"
            >
              <path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 004.25 1.21 1 1 0 01.91 1v3.52a1 1 0 01-1 1A16 16 0 013 4a1 1 0 011-1h3.5a1 1 0 011 .91 11.72 11.72 0 001.21 4.25 1 1 0 01-.27 1.11l-2.2 2.2z" />
            </svg>
          </a>

          {/* Quick Email Button - Hidden on tight compact phones */}
          <a
            href="mailto:info@amaarmechtech.com"
            className="hidden sm:flex items-center justify-center w-10 h-10 text-white border border-white/40 rounded-full transition-all duration-200 hover:bg-[#E15f2B] hover:border-[#E15f2B]"
            aria-label="Email"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-[16px] h-[16px]"
            >
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>

          {/* Trigger Hamburger Action Module */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden flex items-center justify-center w-9 h-9 text-white bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 rounded-full transition-all"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* MOBILE FLYOUT PANEL ARCHITECTURE */}
      <div
        className={`xl:hidden absolute left-4 right-4 bg-[#0257A8] rounded-3xl border border-white/10 shadow-2xl p-6 transition-all duration-300 ease-in-out transform origin-top z-40 ${
          isScrolled ? "top-[84px]" : "top-[110px]"
        } ${
          isOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-4">
          {navLinks.map((link, idx) => {
            const linkActive = isActive(link.href);
            return (
              <li key={idx} className="w-full border-b border-white/5 last:border-0 pb-3 last:pb-0">
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block text-sm font-black uppercase tracking-wider ${
                    linkActive ? "text-[#E15f2B]" : "text-white hover:text-[#E15f2B]"
                  } transition-colors`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          {/* Email Shortcut item inside flyout tray exclusively for standard mobile screens */}
          <li className="sm:hidden pt-2">
            <a
              href="mailto:info@amaarmechtech.com"
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/10 text-white rounded-xl text-xs font-black uppercase tracking-widest border border-white/10 hover:bg-[#E15f2B] transition-colors"
            >
              Send Engineering Request
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}