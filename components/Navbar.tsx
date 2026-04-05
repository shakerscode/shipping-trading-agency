"use client";

import { useState, useEffect } from "react";
import { X, Menu, Phone } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map((link) => link.href.replace("#", ""));
      const scrollPos = window.scrollY + 100;

      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0A1628]/95 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center gap-3 group"
              aria-label="Mother Shipping & Trading Agency — Home"
            >
              <div className="relative">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="32" r="32" fill="#0A1628" />
                  <circle
                    cx="32"
                    cy="14"
                    r="5"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  <line
                    x1="32"
                    y1="19"
                    x2="32"
                    y2="50"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="20"
                    y1="26"
                    x2="44"
                    y2="26"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 32 50 Q 18 50 18 40"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 32 50 Q 46 50 46 40"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <line
                    x1="18"
                    y1="40"
                    x2="14"
                    y2="43"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1="46"
                    y1="40"
                    x2="50"
                    y2="43"
                    stroke="#C9A84C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="20" cy="26" r="2" fill="#C9A84C" />
                  <circle cx="44" cy="26" r="2" fill="#C9A84C" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-[#C9A84C] font-heading font-bold text-xl leading-tight tracking-wider">
                  MSTA
                </span>
                <span className="text-white/70 text-[10px] tracking-widest uppercase leading-tight hidden sm:block">
                  Mother Shipping
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`nav-link text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#C9A84C] active"
                        : "text-white/80 hover:text-white"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+8803112345677"
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
                aria-label="Call us"
              >
                <Phone size={14} aria-hidden="true" />
                <span>+880 31 123 4567</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="btn-gold text-sm px-5 py-2.5 font-semibold rounded"
              >
                Get Quote
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2 text-white/80 hover:text-white transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
            >
              {isMobileOpen ? (
                <X size={24} aria-hidden="true" />
              ) : (
                <Menu size={24} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#0A1628]/98 backdrop-blur-lg"
          onClick={() => setIsMobileOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={`relative flex flex-col items-center justify-center h-full gap-8 transition-transform duration-300 ${
            isMobileOpen ? "translate-y-0" : "-translate-y-8"
          }`}
        >
          {NAV_LINKS.map((link, i) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-3xl font-heading font-bold transition-all duration-200 ${
                  isActive
                    ? "text-[#C9A84C]"
                    : "text-white hover:text-[#C9A84C]"
                }`}
                style={{
                  transitionDelay: isMobileOpen ? `${i * 60}ms` : "0ms",
                }}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}

          <div className="mt-4 flex flex-col items-center gap-4">
            <a
              href="tel:+8803112345677"
              className="flex items-center gap-2 text-white/70 hover:text-white text-lg transition-colors"
            >
              <Phone size={18} aria-hidden="true" />
              <span>+880 31 123 4567</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="btn-gold text-base px-8 py-3 font-semibold rounded"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
