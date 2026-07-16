import React, { useState, useEffect } from "react";
import { CONFIG } from "../config";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-6 relative z-10">
        {/* Name / Logo */}
        <div className="flex flex-col items-center gap-2">
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded bg-gradient-to-br from-[#E50914] to-[#FF2D2D] flex items-center justify-center font-display font-bold text-lg text-white shadow-md shadow-[#E50914]/30">
              S
            </span>
            <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-[#E50914] transition-colors duration-300">
              {CONFIG.name}
            </span>
          </a>
          <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mt-1">
            {CONFIG.title}
          </p>
        </div>

        {/* Copyright separator */}
        <div className="w-16 h-[1px] bg-white/5 mx-auto" />

        <p className="font-sans text-xs text-gray-600 font-medium tracking-tight">
          &copy; {currentYear} Md. Shahnewaz Shadin. All Rights Reserved. Engineered with Pixel Precision.
        </p>
      </div>

      {/* Elegant scroll back-to-top floating button trigger */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-black/85 border border-[#E50914]/30 text-white flex items-center justify-center shadow-lg shadow-black/80 hover:bg-[#E50914] hover:border-transparent hover:scale-110 transition-all duration-300 ${
          showScrollTop ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-75 translate-y-8 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <i className="fa-solid fa-arrow-up text-xs animate-bounce" style={{ animationDuration: "3s" }} />
      </button>
    </footer>
  );
}
