import React from "react";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

export default function Services() {
  const services = [
    {
      icon: "fa-robot",
      title: "AI Website Development",
      description: "Engineering next-generation web platforms, ecommerce hubs, and custom conversion funnels embedded with smart AI capabilities and pixel-perfect layouts.",
      bullets: [
        "Custom high-converting layouts",
        "WordPress & Shopify deep integration",
        "Lightning-fast SEO optimized code",
        "Instant responsive cross-platform builds"
      ]
    },
    {
      icon: "fa-clapperboard",
      title: "Cinematic AI Product Ads",
      description: "Directing high-fidelity, cinema-grade 3D product advertisements and promotional assets powered by industry-leading AI workflows.",
      bullets: [
        "AI-generated 3D product physics",
        "Cinematic motion dynamics & tracking",
        "Social media formats (TikTok/Reels/YouTube)",
        "Brand-focused high-impact scripting"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#121212] relative overflow-hidden">
      {/* Background blobs for visual interest */}
      <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] bg-[#E50914]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[350px] h-[350px] bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="font-mono text-xs md:text-sm text-[#E50914] uppercase tracking-widest font-semibold">
            02 / What I Do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
            Premium <span className="text-shimmer text-glow-red">Services</span>
          </h2>
          <div className="w-16 h-1 bg-[#E50914] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(229,9,20,0.5)]" />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="h-full">
              <ScrollReveal className="h-full">
                <TiltCard className="h-full rounded-2xl border border-white/5 bg-[#1A1A1A]/90 p-8 sm:p-10 flex flex-col justify-between hover:border-[#E50914]/40 hover:shadow-[0_0_30px_rgba(229,9,20,0.25)] transition-all duration-300">
                <div className="space-y-6">
                  {/* Icon Box with Red Glow Circle */}
                  <div className="w-16 h-16 rounded-xl bg-[#E50914]/10 border border-[#E50914]/20 flex items-center justify-center text-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.1)] group-hover:scale-110 transition-transform">
                    <i className={`fa-solid ${service.icon} text-2xl`} />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {service.title}
                  </h3>

                  <p className="font-sans text-sm text-gray-400 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="h-[1px] bg-white/5 my-4" />

                  {/* Feature Checklists */}
                  <ul className="space-y-3">
                    {service.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-[#E50914]/15 flex items-center justify-center text-[#E50914] mt-0.5 shadow-[0_0_10px_rgba(229,9,20,0.1)]">
                          <i className="fa-solid fa-check text-[10px]" />
                        </span>
                        <span className="font-sans text-sm text-gray-300 font-medium">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-white group"
                  >
                    Discuss project 
                    <i className="fa-solid fa-arrow-right text-[#E50914] group-hover:translate-x-2 transition-transform duration-300" />
                  </a>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
