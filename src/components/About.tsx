import React, { useState, useEffect, useRef } from "react";
import ScrollReveal from "./ScrollReveal";
import aboutCollage from "../assets/images/about_collage_1784124553906.jpg";

// Custom inline scroll-triggered count-up component
function CountUp({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsCounting(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isCounting) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isCounting, end, duration]);

  return (
    <span ref={ref} className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight text-glow-red">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const stats = [
    { value: 120, suffix: "+", label: "Completed Projects" },
    { value: 85, suffix: "+", label: "Satisfied Clients" },
    { value: 5, suffix: "+", label: "Years Experience" },
    { value: 40, suffix: "+", label: "3D Cinematic Ads" }
  ];

  const highlights = [
    { icon: "fa-wordpress", label: "WordPress Engineering" },
    { icon: "fa-shopify", label: "Shopify Conversion Setup" },
    { icon: "fa-wand-magic-sparkles", label: "AI 3D Cinematic Direction" },
    { icon: "fa-magnifying-glass-chart", label: "SEO Speed Optimization" }
  ];

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Absolute Decorative elements */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-[#E50914]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="font-mono text-xs md:text-sm text-[#E50914] uppercase tracking-widest font-semibold">
            01 / Introduction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
            The Mind Behind The <span className="text-shimmer text-glow-red">Craft</span>
          </h2>
          <div className="w-16 h-1 bg-[#E50914] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal className="relative flex justify-center">
              {/* Backglow panel behind the image */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#E50914]/20 to-purple-600/10 rounded-2xl blur-xl opacity-80" />

              {/* Main Image Frame */}
              <div className="relative rounded-xl border border-white/10 p-2 bg-[#121212]/90 shadow-2xl overflow-hidden group">
                <img
                  src={aboutCollage}
                  alt="Md. Shahnewaz Shadin Creative Studio"
                  referrerPolicy="no-referrer"
                  className="rounded-lg w-full h-auto object-cover max-w-[420px] filter brightness-90 hover:brightness-100 transition-all duration-500 hover:scale-[1.02]"
                />
                {/* Visual Glass Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
              </div>

              {/* Decorative Tech Grid Box */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-grid-overlay opacity-35 z-[-1] pointer-events-none" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-grid-overlay opacity-35 z-[-1] pointer-events-none" />
            </ScrollReveal>
          </div>

          {/* Right Column: Bio details */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal className="space-y-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                Md. Shahnewaz Shadin
              </h3>
              <p className="font-sans text-sm sm:text-base text-gray-400 leading-relaxed">
                I am a professional Web Developer specializing in premium WordPress and Shopify ecommerce scaling, combined with expertise as an AI Cinematic 3D Ads Creator. I build high-performance storefronts that turn visitors into loyal customers, and supplement them with stunning, cinema-grade product ads powered by cutting-edge generative AI models.
              </p>
              <p className="font-sans text-sm sm:text-base text-gray-400 leading-relaxed">
                My workflow is built around pixel-perfection, rigorous code standards, lightning-fast SEO optimization, and heavy brand storytelling. Whether constructing a complex corporate web hub or rendering a futuristic 3D commercial splash, my focus is always on capturing attention and maximizing business conversions.
              </p>
            </ScrollReveal>

            {/* Specialties Badges Grid */}
            <ScrollReveal className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3.5 rounded-lg bg-[#121212] border border-white/5 hover:border-[#E50914]/30 hover:bg-black/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded bg-[#E50914]/10 flex items-center justify-center text-[#E50914] group-hover:bg-[#E50914] group-hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(229,9,20,0.05)]">
                    <i className={`fa-brands ${item.icon.startsWith("fa-") ? "fa-solid" : ""} ${item.icon} text-lg`} />
                  </div>
                  <span className="font-sans text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                </div>
              ))}
            </ScrollReveal>

            {/* Stat Counters Grid */}
            <ScrollReveal className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/5">
              {stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left space-y-1">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                  <p className="font-sans text-xs text-gray-400 font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
