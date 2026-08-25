import React from "react";
import Link from "next/link";
import { X } from "lucide-react";

export default function RetrofitPage() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white pt-32 pb-24 px-6 md:px-12 flex flex-col items-center justify-center">
      <Link href="/#products" className="absolute top-8 left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-300 z-50">
        <X size={24} />
      </Link>
      <h1 className="text-4xl md:text-6xl font-display font-black text-center mb-6">
        Retro-Kitting Kit
      </h1>
      <p className="text-lg md:text-xl text-[#A3A3A3] text-center max-w-2xl mb-12">
        Transform your existing petrol two-wheeler into a smart hybrid vehicle with ELESPA’s plug-in hybrid retrofit technology. Coming soon.
      </p>
    </div>
  );
}
