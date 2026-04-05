"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Send,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/lib/constants";

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

function InputField({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[#1A2744] font-medium text-sm mb-1.5"
      >
        {label}
        {required && (
          <span className="text-[#C9A84C] ml-1" aria-label="required">
            *
          </span>
        )}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full px-4 py-3 rounded border text-[#1A2744] placeholder:text-[#94A3B8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40 focus:border-[#C9A84C] transition-all duration-200 ${
          error ? "border-red-400 bg-red-50" : "border-gray-200 bg-white"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="text-red-500 text-xs mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const updateField = (field: keyof FormData) => (value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (formData.message.trim().length < 20) {
      newErrors.message = "Message should be at least 20 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In production, replace with actual API call
    setStatus("success");
    setFormData(initialFormData);

    // Reset after 8 seconds
    setTimeout(() => setStatus("idle"), 8000);
  };

  return (
    <section
      id="contact"
      className="bg-[#F4F7FC] py-20 lg:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-badge mb-4 block"
          >
            Get In Touch
          </motion.span>

          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2744]"
          >
            Request a{" "}
            <span className="relative inline-block">
              Quote
              <span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#C9A84C] rounded"
                aria-hidden="true"
              />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#94A3B8] text-lg max-w-2xl mx-auto mt-4"
          >
            Our team will respond within 24 hours with a tailored shipping
            solution for your business.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10 border border-gray-100">
              {/* Success State */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-8 gap-4"
                  role="alert"
                  aria-live="polite"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-600" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-bold text-[#1A2744] text-xl">
                    Message Sent!
                  </h3>
                  <p className="text-[#64748B] max-w-sm">
                    Thank you for reaching out. Our team will review your
                    request and respond within 24 business hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-outline-gold mt-2"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}

              {/* Error State */}
              {status === "error" && (
                <div
                  className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg mb-6"
                  role="alert"
                  aria-live="assertive"
                >
                  <AlertCircle size={20} className="text-red-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-red-700 font-medium text-sm">
                      Something went wrong
                    </p>
                    <p className="text-red-600 text-xs mt-1">
                      Please try again or contact us directly at{" "}
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>
              )}

              {/* Form */}
              {status !== "success" && (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Contact and quote request form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <InputField
                      label="Full Name"
                      id="name"
                      value={formData.name}
                      onChange={updateField("name")}
                      placeholder="Your full name"
                      required
                      error={errors.name}
                    />
                    <InputField
                      label="Company"
                      id="company"
                      value={formData.company}
                      onChange={updateField("company")}
                      placeholder="Company name"
                    />
                    <InputField
                      label="Email Address"
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={updateField("email")}
                      placeholder="your@company.com"
                      required
                      error={errors.email}
                    />
                    <InputField
                      label="Phone Number"
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={updateField("phone")}
                      placeholder="+880 1X XX XX XXXX"
                    />
                  </div>

                  {/* Service Select */}
                  <div className="mb-5">
                    <label
                      htmlFor="service"
                      className="block text-[#1A2744] font-medium text-sm mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => updateField("service")(e.target.value)}
                      className="w-full px-4 py-3 rounded border border-gray-200 bg-white text-[#1A2744] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40 focus:border-[#C9A84C] transition-all duration-200"
                      aria-label="Select the service you require"
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                      <option value="other">Other / General Inquiry</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-[#1A2744] font-medium text-sm mb-1.5"
                    >
                      Message
                      <span className="text-[#C9A84C] ml-1" aria-label="required">
                        *
                      </span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => updateField("message")(e.target.value)}
                      placeholder="Describe your shipping requirements, cargo type, origin/destination, and any special requirements..."
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`w-full px-4 py-3 rounded border text-[#1A2744] placeholder:text-[#94A3B8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40 focus:border-[#C9A84C] transition-all duration-200 resize-none ${
                        errors.message
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 bg-white"
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="text-red-500 text-xs mt-1"
                        role="alert"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full btn-gold py-4 rounded font-semibold text-base inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    aria-busy={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Details */}
            <div className="bg-[#0A1628] rounded-2xl p-7 space-y-6">
              <h3 className="font-heading font-bold text-white text-xl">
                Contact Details
              </h3>

              <div className="space-y-5">
                {/* Address */}
                <div className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <MapPin size={18} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs mb-1 uppercase tracking-wider">
                      Office Address
                    </div>
                    <address className="text-white text-sm not-italic leading-relaxed">
                      {COMPANY_INFO.address.line1}
                      <br />
                      {COMPANY_INFO.address.city},{" "}
                      {COMPANY_INFO.address.district}
                      <br />
                      {COMPANY_INFO.address.country}
                    </address>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Phone size={18} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs mb-1 uppercase tracking-wider">
                      Phone
                    </div>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                      className="text-white text-sm hover:text-[#C9A84C] transition-colors block"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.phoneMobile.replace(/\s/g, "")}`}
                      className="text-white/70 text-sm hover:text-[#C9A84C] transition-colors block"
                    >
                      {COMPANY_INFO.phoneMobile}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Mail size={18} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs mb-1 uppercase tracking-wider">
                      Email
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-white text-sm hover:text-[#C9A84C] transition-colors block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.emailQuote}`}
                      className="text-white/70 text-sm hover:text-[#C9A84C] transition-colors block"
                    >
                      {COMPANY_INFO.emailQuote}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Clock size={18} className="text-[#C9A84C]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs mb-1 uppercase tracking-wider">
                      Business Hours
                    </div>
                    <div className="text-white text-sm">
                      {COMPANY_INFO.businessHours.weekdays}
                    </div>
                    <div className="text-white/70 text-sm">
                      {COMPANY_INFO.businessHours.hours}
                    </div>
                    <div className="text-white/40 text-xs mt-1">
                      Closed: {COMPANY_INFO.businessHours.closed}
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white rounded-lg px-4 py-3 transition-colors duration-200"
                aria-label="Chat with us on WhatsApp"
              >
                <MessageSquare size={18} aria-hidden="true" />
                <span className="font-medium text-sm">
                  Chat on WhatsApp
                </span>
              </a>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 h-56">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14756.408628963065!2d91.79827357910156!3d22.33578109999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd8a64a91c7f3%3A0x8ea5a4df4ae4b9e5!2sAgrabad%2C%20Chattogram!5e0!3m2!1sen!2sbd!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MSTA Office Location — Agrabad, Chittagong"
                aria-label="Google Maps showing MSTA office location in Agrabad, Chittagong"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
