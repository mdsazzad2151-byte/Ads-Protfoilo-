import React, { useState } from "react";
import { CONFIG } from "../config";
import ScrollReveal from "./ScrollReveal";

interface ToastState {
  show: boolean;
  type: "success" | "error" | "info";
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState>({
    show: false,
    type: "info",
    message: ""
  });

  const triggerToast = (type: "success" | "error" | "info", message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // Clear error on change
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", phone: "", email: "", message: "" };

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required";
      isValid = false;
    }

    // Email Validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
      isValid = false;
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Please provide a valid email address";
      isValid = false;
    }

    // Phone Validation
    const phonePattern = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!phonePattern.test(formData.phone)) {
      newErrors.phone = "Please provide a valid phone pattern";
      isValid = false;
    }

    // Message Validation
    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const messageText = `📩 New Portfolio Contact\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nMessage: ${formData.message}`;

    // Check if Telegram bot variables are configured
    const token = CONFIG.telegramBotToken;
    const chatId = CONFIG.telegramChatId;

    if (!token || !chatId || token === "YOUR_BOT_TOKEN_HERE" || chatId === "YOUR_CHAT_ID_HERE") {
      // Graceful fallback for unconfigured telegram parameters
      setTimeout(() => {
        setIsSubmitting(false);
        triggerToast(
          "success",
          "📩 Message Simulated! (Configure telegramBotToken & telegramChatId in config.ts for actual delivery)"
        );
        setFormData({ name: "", phone: "", email: "", message: "" });
      }, 1500);
      return;
    }

    try {
      const url = `https://api.telegram.org/bot${token}/sendMessage`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText,
          parse_mode: "HTML"
        })
      });

      if (response.ok) {
        triggerToast("success", "🚀 Message sent successfully! I will contact you shortly.");
        setFormData({ name: "", phone: "", email: "", message: "" });
      } else {
        const errData = await response.json();
        console.error("Telegram API Error:", errData);
        triggerToast("error", `❌ Failed to transmit message. API Status: ${response.status}`);
      }
    } catch (err) {
      console.error("Contact Form Fetch Error:", err);
      triggerToast("error", "❌ Connection error! Failed to dispatch packet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#121212] relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-[#E50914]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="font-mono text-xs md:text-sm text-[#E50914] uppercase tracking-widest font-semibold">
            06 / Connect
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
            Let's Make It <span className="text-shimmer text-glow-red">Reality</span>
          </h2>
          <div className="w-16 h-1 bg-[#E50914] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-white tracking-tight leading-snug">
                Let's construct <br />
                something <span className="text-[#E50914] text-glow-red">legendary</span>.
              </h3>
              <p className="font-sans text-sm sm:text-base text-gray-400 leading-relaxed">
                Ready to upscale your e-commerce conversion rates or broadcast your next luxury campaign? Drop me a line directly. I handle WordPress development, custom Shopify themes, and top-tier 3D cinematic assets.
              </p>
            </ScrollReveal>

            {/* Direct coordinate boxes */}
            <ScrollReveal className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-white/5">
                <div className="w-11 h-11 rounded-lg bg-[#E50914]/10 border border-[#E50914]/20 flex items-center justify-center text-[#E50914]">
                  <i className="fa-regular fa-envelope text-lg" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-semibold">Email Channel</p>
                  <a href={`mailto:${CONFIG.email}`} className="font-sans text-sm sm:text-base font-bold text-white hover:text-[#E50914] transition-colors">
                    {CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-white/5">
                <div className="w-11 h-11 rounded-lg bg-[#E50914]/10 border border-[#E50914]/20 flex items-center justify-center text-[#E50914]">
                  <i className="fa-solid fa-earth-americas text-lg" />
                </div>
                <div>
                  <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-semibold">Base Location</p>
                  <p className="font-sans text-sm sm:text-base font-bold text-white">
                    Dhaka, Bangladesh / Remote Worldwide
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive Form Card */}
          <div className="lg:col-span-7 w-full">
            <ScrollReveal>
              <form
                onSubmit={handleSubmit}
                className="p-8 sm:p-10 rounded-2xl border border-white/5 bg-[#1A1A1A]/90 space-y-6 shadow-2xl relative"
                noValidate
              >
                {/* Name field */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Full Name <span className="text-[#E50914]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3.5 rounded bg-[#121212] border ${
                      errors.name ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-[#E50914]"
                    } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-current transition-all`}
                  />
                  {errors.name && <p className="font-sans text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Grid fields for Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Phone Number <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+880 1700-000000"
                      disabled={isSubmitting}
                      className={`w-full px-4 py-3.5 rounded bg-[#121212] border ${
                        errors.phone ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-[#E50914]"
                      } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-current transition-all`}
                    />
                    {errors.phone && <p className="font-sans text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Email Address <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="johndoe@gmail.com"
                      disabled={isSubmitting}
                      className={`w-full px-4 py-3.5 rounded bg-[#121212] border ${
                        errors.email ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-[#E50914]"
                      } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-current transition-all`}
                    />
                    {errors.email && <p className="font-sans text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Message Details <span className="text-[#E50914]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Describe your web development needs or ad concept..."
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3.5 rounded bg-[#121212] border ${
                      errors.message ? "border-red-500 focus:border-red-500" : "border-white/5 focus:border-[#E50914]"
                    } text-white font-sans text-sm focus:outline-none focus:ring-1 focus:ring-current resize-none transition-all`}
                  />
                  {errors.message && <p className="font-sans text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded bg-[#E50914] hover:bg-[#FF2D2D] disabled:bg-[#E50914]/50 disabled:cursor-not-allowed text-white text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#E50914]/30 hover:shadow-[#FF2D2D]/50 transition-all duration-300"
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-circle-notch animate-spin mr-1" />
                      Transmitting Packets...
                    </>
                  ) : (
                    <>
                      <i className="fa-regular fa-paper-plane" />
                      Send Secure Message
                    </>
                  )}
                </button>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification Box */}
      <div
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl border flex items-center gap-3 shadow-2xl transition-all duration-500 translate-y-0 max-w-md ${
          toast.show ? "opacity-100 scale-100 translate-x-0" : "opacity-0 scale-90 translate-x-12 pointer-events-none"
        } ${
          toast.type === "success"
            ? "bg-black/95 border-[#22C55E]/30 text-white"
            : toast.type === "error"
            ? "bg-black/95 border-[#EF4444]/30 text-white"
            : "bg-black/95 border-white/10 text-white"
        }`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            toast.type === "success"
              ? "bg-[#22C55E]/10 text-[#22C55E]"
              : toast.type === "error"
              ? "bg-[#EF4444]/10 text-[#EF4444]"
              : "bg-white/10 text-white"
          }`}
        >
          {toast.type === "success" && <i className="fa-solid fa-circle-check" />}
          {toast.type === "error" && <i className="fa-solid fa-circle-xmark" />}
          {toast.type === "info" && <i className="fa-solid fa-circle-info" />}
        </div>
        <p className="font-sans text-xs sm:text-sm font-semibold">{toast.message}</p>
      </div>
    </section>
  );
}
