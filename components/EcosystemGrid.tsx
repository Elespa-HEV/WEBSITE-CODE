"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Link from "next/link";

const products = [
  {
    id: "01",
    title: "Retro-Fitting Kit",
    description: "Transform your existing petrol two-wheeler into a smart hybrid vehicle with ELESPA’s plug-in hybrid retrofit technology.",
    bg: "/images/product-lineup/retrofit.png",
    href: "/products/retrofit",
    cta: "Explore Retrofit Kit"
  },
  {
    id: "02",
    title: "B2B Fleet & Enterprise",
    description: "Power business mobility with scalable hybrid solutions for fleets, deliveries, employee mobility and enterprise transportation.",
    bg: "/images/product-lineup/b2b.jpeg",
    href: "/business",
    cta: "Explore B2B Solutions"
  },
  {
    id: "03",
    title: "B2C Mobility",
    description: "Experience smarter urban mobility with ELESPA — flexible, connected and designed for everyday riders.",
    bg: "/images/product-lineup/b2c.jpeg",
    href: "/products",
    cta: "Explore B2C"
  }
];

export default function EcosystemGrid() {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Register ScrollTrigger in this component's context before use
    gsap.registerPlugin(ScrollTrigger);

    if (gridRef.current) {
      const cards = gridRef.current.children;
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-[#F5F5F5] text-[#0A0A0A] pt-10 lg:pt-12 pb-10 lg:pb-14 overflow-hidden relative" style={{ colorScheme: "light" }}>
      <div className="container relative z-10">

        {/* White Bordered Container */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 lg:p-12 border border-[var(--border-subtle)] shadow-sm relative overflow-hidden" style={{ colorScheme: "light" }}>

          {/* Yellow left accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-yellow)] opacity-60" />

          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 relative z-10">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-display font-black text-3xl md:text-4xl tracking-tight text-[#0A0A0A]">
                Our Product Lineup
              </h2>
              <p className="text-[14px] text-[#525252] leading-relaxed">
                Three ways to experience ELESPA. Retrofit your existing vehicle, power your business, or choose smarter mobility for everyday life.
              </p>
            </div>
            <p className="text-[14px] text-[#525252] font-medium tracking-wide text-left md:text-right md:pb-2">
              Three solutions. <span className="text-[var(--accent-yellow)] font-bold">One intelligent mobility platform.</span>
            </p>
          </div>

          {/* Cards Grid */}
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:h-[420px] min-h-[350px]">
            {products.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group relative rounded-2xl overflow-hidden bg-[#1A1A1A] isolation-isolate flex flex-col justify-between p-6 cursor-pointer border border-white/10 hover:border-[var(--accent-yellow)]/40 hover:-translate-y-1 transition-all duration-300"
                style={{ colorScheme: "dark" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0c] to-[#1a1a1e] z-0" />
                <div className="absolute inset-0 z-0 overflow-hidden opacity-85 group-hover:opacity-100 transition-opacity duration-500">
                  <img
                    src={product.bg}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-standard)] scale-100 group-hover:scale-[1.05]"
                  />
                </div>

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/50 z-10 pointer-events-none" />

                {/* Top Content */}
                <div className="relative z-20 flex flex-col items-start transform transition-transform duration-500 ease-[var(--ease-standard)] group-hover:translate-y-1">
                  <div className="text-white/60 font-display text-[13px] tracking-widest mb-3 transition-colors duration-300 group-hover:text-[var(--accent-yellow)]">
                    {product.id}
                  </div>
                  <h3 className="text-[17px] font-bold text-white mb-2 font-display leading-tight">{product.title}</h3>
                  <p className="text-[12px] text-white/60 font-medium leading-relaxed max-w-full">
                    {product.description}
                  </p>
                </div>

                {/* Bottom Arrow */}
                <div className="relative z-20 mt-8 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 ease-out group-hover:bg-[var(--accent-yellow)] shadow-lg shrink-0">
                    <ArrowRight size={16} strokeWidth={2.5} className="transform transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
