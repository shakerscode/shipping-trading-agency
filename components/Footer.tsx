"use client";

import { useState } from "react";
import { Facebook, Linkedin, MessageSquare, Mail, ArrowRight } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#0A1628] text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Gold top border */}
      <div
        className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <svg
                width="40"
                height="40"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="32" cy="32" r="32" fill="#1E3A5F" />
                <circle cx="32" cy="14" r="5" stroke="#C9A84C" strokeWidth="2.5" fill="none" />
                <line x1="32" y1="19" x2="32" y2="50" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="20" y1="26" x2="44" y2="26" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 32 50 Q 18 50 18 40" stroke="#C9A84C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 32 50 Q 46 50 46 40" stroke="#C9A84C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <line x1="18" y1="40" x2="14" y2="43" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="46" y1="40" x2="50" y2="43" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="20" cy="26" r="2" fill="#C9A84C" />
                <circle cx="44" cy="26" r="2" fill="#C9A84C" />
              </svg>
              <div>
                <div className="text-[#C9A84C] font-heading font-bold text-xl">MSTA</div>
                <div className="text-white/50 text-[10px] tracking-widest uppercase">
                  Mother Shipping
                </div>
              </div>
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Bangladesh&apos;s trusted inland and cargo shipping agency since 2001. Safe,
              efficient, and compliant movement of goods across all major ports.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3" role="list" aria-label="Social media links">
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#C9A84C]/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] transition-all duration-300"
                aria-label="Follow us on Facebook"
                role="listitem"
              >
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#C9A84C]/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] transition-all duration-300"
                aria-label="Connect on LinkedIn"
                role="listitem"
              >
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#C9A84C]/20 flex items-center justify-center text-white/60 hover:text-[#C9A84C] transition-all duration-300"
                aria-label="Message us on WhatsApp"
                role="listitem"
              >
                <MessageSquare size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5 text-base">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3" role="list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-white/60 hover:text-[#C9A84C] text-sm transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <span
                        className="w-1 h-1 rounded-full bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] transition-colors"
                        aria-hidden="true"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5 text-base">
              Our Services
            </h3>
            <ul className="space-y-3" role="list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, "#services")}
                    className="text-white/60 hover:text-[#C9A84C] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span
                      className="w-1 h-1 rounded-full bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] transition-colors"
                      aria-hidden="true"
                    />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + Newsletter */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-5 text-base">
              Contact Us
            </h3>

            <div className="space-y-3 mb-7">
              <div className="flex gap-3">
                <Mail
                  size={14}
                  className="text-[#C9A84C] flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white/60 hover:text-[#C9A84C] text-sm transition-colors block"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="2"
                  className="flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.04 2.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14v2.92z" />
                </svg>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                  className="text-white/60 hover:text-[#C9A84C] text-sm transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C9A84C"
                  strokeWidth="2"
                  className="flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-white/60 text-sm">
                  Agrabad, Chittagong, BD
                </span>
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-white/70 text-sm mb-3">
                Subscribe for shipping updates
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-[#C9A84C] text-sm">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>You&apos;re subscribed!</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex gap-2"
                  aria-label="Email newsletter subscription"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    aria-label="Email address for newsletter"
                    className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-[#C9A84C] text-[#0A1628] rounded hover:bg-[#E5C97A] transition-colors flex-shrink-0"
                    aria-label="Subscribe to newsletter"
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-white/40 text-xs text-center sm:text-left">
              &copy; {currentYear} Mother Shipping &amp; Trading Agency. All
              rights reserved.
            </p>

            <p className="text-white/20 text-xs italic hidden sm:block">
              Made with care for maritime excellence
            </p>

            <div className="flex gap-6">
              <a
                href="/privacy-policy"
                className="text-white/40 hover:text-white/70 text-xs transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/sitemap.xml"
                className="text-white/40 hover:text-white/70 text-xs transition-colors"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
