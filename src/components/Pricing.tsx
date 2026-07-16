import React, { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

interface Plan {
  category: "web" | "ads";
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
  delivery: string;
  icon: string;
}

export default function Pricing() {
  const [activeCategory, setActiveCategory] = useState<"all" | "web" | "ads">("all");

  const plans: Plan[] = [
    // Category 1: AI Website Development
    {
      category: "web",
      name: "Basic Setup",
      price: "$50",
      description: "Perfect for single-page high-converting portfolios or minimalist landing pages.",
      features: [
        "1 Landing Page UI/UX Design",
        "100% Responsive Design",
        "Interactive Secure Contact Form",
        "Basic SEO Structure Setup",
        "Direct Project Code Handoff"
      ],
      popular: false,
      delivery: "3 Days Delivery",
      icon: "fa-solid fa-code"
    },
    {
      category: "web",
      name: "Standard Suite",
      price: "$150",
      description: "Our signature professional-grade package built to scale online conversions.",
      features: [
        "Up to 5 Pages Deep Custom Build",
        "Premium Immersive UI/UX Design",
        "100% Responsive Device Layouts",
        "Direct WhatsApp & Call Integration",
        "Advanced Core SEO Structure",
        "Page-Speed Load Optimization"
      ],
      popular: true,
      delivery: "5 Days Delivery",
      icon: "fa-solid fa-rocket"
    },
    {
      category: "web",
      name: "Premium Engine",
      price: "$300",
      description: "Ultra-high-end luxury digital presence with complex assets and priority backup.",
      features: [
        "Up to 10 Pages Full-scale Platform",
        "Bespoke High-Fidelity Custom Design",
        "AI Features Integration (If Required)",
        "Advanced Competitive SEO Optimization",
        "Vapor-Speed Performance Auditing",
        "Omni-channel Social Media Setup",
        "30 Days Dedicated Technical Support"
      ],
      popular: false,
      delivery: "7 Days Delivery",
      icon: "fa-solid fa-crown"
    },

    // Category 2: Cinematic AI Product Ads
    {
      category: "ads",
      name: "Basic Creative",
      price: "$40",
      description: "Sleek and short social media product splash to rapidly capture audience scrolls.",
      features: [
        "15–20 Second High-Impact Video",
        "HD 1080p Cinematic Output Resolution",
        "Curated Premium Background Music",
        "Basic Motion Dynamics Setup",
        "Professional Sound Synthesis"
      ],
      popular: false,
      delivery: "2 Days Delivery",
      icon: "fa-solid fa-video"
    },
    {
      category: "ads",
      name: "Standard Cinematic",
      price: "$100",
      description: "Pro cinematic advertising crafted with high-fidelity fluid physical simulations.",
      features: [
        "30–45 Second Cinematic Product Ad",
        "High-End Professional Video Editing",
        "Atmospheric Immersive Sound Design",
        "Cinematic Motion Transitions & Tracking",
        "Full HD Crisp Dynamic Export",
        "Perfect Aspect Ratio for Reels/TikTok"
      ],
      popular: true,
      delivery: "4 Days Delivery",
      icon: "fa-solid fa-clapperboard"
    },
    {
      category: "ads",
      name: "Premium Luxury Commercial",
      price: "$200",
      description: "The ultimate tier for luxury brands aiming to establish absolute market dominance.",
      features: [
        "45–60 Second Luxury Brand Commercial",
        "Premium Cinematic Depth & Realism Look",
        "Professional Grade Color Correction & Grading",
        "Advanced Dynamic Surround Sound Design",
        "UHD 4K Premium Export Quality",
        "Full Commercial Usage License",
        "Bespoke Visual Effects and Simulations"
      ],
      popular: false,
      delivery: "5 Days Delivery",
      icon: "fa-solid fa-wand-magic-sparkles"
    }
  ];

  const filteredPlans = plans.filter((plan) => {
    if (activeCategory === "all") return true;
    return plan.category === activeCategory;
  });

  return (
    <section id="pricing" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Ambient Glow Elements */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#E50914]/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-red-900/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-[#E50914]/3 rounded-full blur-[150px] pointer-events-none" />

      {/* Floating Cinematic Particle Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#E50914] animate-pulse"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3 + 0.1,
              animationDuration: `${Math.random() * 5 + 4}s`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-12">
          <p className="font-mono text-xs md:text-sm text-[#E50914] uppercase tracking-widest font-semibold">
            05 / Investment Plans
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
            Pricing & <span className="text-shimmer text-glow-red">Packages</span>
          </h2>
          <div className="w-16 h-1 bg-[#E50914] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
        </ScrollReveal>

        {/* Category Toggle Switcher */}
        <ScrollReveal className="flex justify-center mb-16">
          <div className="inline-flex p-1.5 rounded-full bg-black/60 border border-white/5 shadow-inner">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 sm:px-7 py-2.5 rounded-full font-display text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/45"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setActiveCategory("web")}
              className={`px-5 sm:px-7 py-2.5 rounded-full font-display text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === "web"
                  ? "bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/45"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              🌐 Web Dev
            </button>
            <button
              onClick={() => setActiveCategory("ads")}
              className={`px-5 sm:px-7 py-2.5 rounded-full font-display text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === "ads"
                  ? "bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-white shadow-lg shadow-[#E50914]/45"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              🎬 Cinematic Ads
            </button>
          </div>
        </ScrollReveal>

        {/* Grid of Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">
          {filteredPlans.map((plan, index) => (
            <div key={index} className="h-full flex">
              <ScrollReveal className="h-full w-full flex">
                <TiltCard
                  intensity={plan.popular ? 8 : 4}
                  className={`w-full rounded-[24px] border flex flex-col justify-between p-8 sm:p-10 transition-all duration-300 relative group overflow-hidden ${
                    plan.popular
                      ? "bg-[#1A1A1A]/90 border-[#E50914] shadow-[0_0_35px_rgba(229,9,20,0.25)]"
                      : "bg-[#121212]/80 border-white/5 hover:border-white/15 hover:bg-[#1A1A1A]/90"
                  }`}
                >
                  {/* Glass reflection effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  {/* Soft red background glow for popular card */}
                  {plan.popular && (
                    <div className="absolute -top-[20%] -right-[20%] w-[200px] h-[200px] bg-[#E50914] rounded-full blur-[80px] opacity-20 pointer-events-none" />
                  )}

                  {/* Popular Floating Badge */}
                  {plan.popular && (
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#E50914] to-[#FF2D2D] text-[9px] font-bold tracking-widest uppercase text-white shadow-md shadow-[#E50914]/40">
                      Most Popular
                    </span>
                  )}

                  {/* Category Identifier Tag */}
                  <span className="absolute top-4 left-4 font-mono text-[9px] font-bold uppercase tracking-widest text-gray-500">
                    {plan.category === "web" ? "🌐 WEB DEV" : "🎬 CINEMATIC"}
                  </span>

                  <div className="space-y-6 pt-2">
                    {/* 3D Glassmorphic Icon Box */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E50914]/15 to-[#FF2D2D]/5 border border-white/10 flex items-center justify-center text-[#E50914] shadow-[0_4px_20px_rgba(229,9,20,0.15)] group-hover:scale-110 group-hover:shadow-[0_4px_30px_rgba(229,9,20,0.3)] transition-all duration-300">
                      <i className={`${plan.icon} text-xl`} />
                    </div>

                    {/* Plan Name & Description */}
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {plan.name}
                      </h3>
                      <p className="font-sans text-xs text-gray-400 mt-2 min-h-[40px] leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    {/* Pricing Tag */}
                    <div className="flex items-baseline gap-1 py-1">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-shimmer text-glow-red">
                        {plan.price}
                      </span>
                      <span className="font-sans text-xs text-gray-500 font-semibold uppercase tracking-wider ml-1">
                        / Project
                      </span>
                    </div>

                    <div className="h-[1px] bg-white/5" />

                    {/* Features List */}
                    <ul className="space-y-3">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-[#E50914]/15 flex items-center justify-center text-[#E50914] mt-0.5 shadow-[0_0_10px_rgba(229,9,20,0.1)] group-hover:scale-110 transition-transform">
                            <i className="fa-solid fa-check text-[9px] animate-pulse" />
                          </span>
                          <span className="font-sans text-xs sm:text-sm text-gray-300 font-medium leading-tight">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer Action items */}
                  <div className="pt-8 space-y-4">
                    {/* Delivery duration text */}
                    <div className="flex items-center justify-center gap-2 font-mono text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                      <i className="fa-regular fa-clock text-[#E50914]" />
                      {plan.delivery}
                    </div>

                    <a
                      href="#contact"
                      className={`w-full block py-3.5 rounded-xl text-center text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                        plan.popular
                          ? "bg-[#E50914] hover:bg-[#FF2D2D] text-white shadow-[0_4px_25px_rgba(229,9,20,0.4)] hover:shadow-[0_4px_35px_rgba(229,9,20,0.6)]"
                          : "bg-white/5 hover:bg-[#E50914] border border-white/10 hover:border-transparent text-white hover:shadow-[0_4px_20px_rgba(229,9,20,0.3)]"
                      }`}
                    >
                      Get Started
                    </a>
                  </div>
                </TiltCard>
              </ScrollReveal>
            </div>
          ))}
        </div>

        {/* Custom Project Negotiation Note */}
        <ScrollReveal className="text-center mt-16">
          <p className="font-sans text-xs sm:text-sm text-gray-400 max-w-xl mx-auto leading-relaxed italic">
            <i className="fa-solid fa-circle-info text-[#E50914] mr-2" />
            Have a custom campaign setup or specific website feature requirement? All pricing tiers are fully scalable and open to negotiation to match your business scale.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
