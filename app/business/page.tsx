import React from "react";
import Link from "next/link";
import { X } from "lucide-react";

export default function BusinessPage() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white pt-32 pb-24 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden" style={{ colorScheme: "dark" }}>
      <Link href="/#products" className="absolute top-8 left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-300 z-50">
        <X size={24} />
      </Link>

      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full opacity-40"
        >
          <source src="/B2B_aj_gwr_video_mvp.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A] opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-display font-black text-center mb-6">
          B2B Fleet & Enterprise
        </h1>
        <p className="text-lg md:text-xl text-[#A3A3A3] text-center max-w-2xl mb-12">
          Power business mobility with scalable hybrid solutions for fleets, deliveries, employee mobility and enterprise transportation.<br /><br />
          <span className="text-[#FFC107] font-semibold">Coming soon.</span>
        </p>
      </div>
    </div>
  );
}
