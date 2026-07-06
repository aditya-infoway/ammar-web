import React from "react";
import { ArrowRight, Award, Shield, Clock, Settings } from "lucide-react";
import ImageHover from "./ImageHover";

const CompanyIntroduction = () => {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* SECTION 1: Image Left, Content Right */}
        <div className="relative">
          {/* Decorative line */}
          <div className="absolute -top-6 left-12 w-0.5 h-12 bg-[#E15F2B] hidden md:block" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Image */}
            <div className="relative order-1 lg:order-1">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageHover
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
                  hoverSrc="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
                  alt="Industrial Factory"
                  className="w-full h-full"
                />
                {/* Your badge remains here */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg z-10">
                  <span className="text-[#0257A8] font-bold text-sm">
                    Est. 2015
                  </span>
                </div>
              </div>
              {/* Accent border */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-[#E15F2B] rounded-2xl hidden lg:block" />
            </div>

            {/* Right: Content */}
            <div className="order-2 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0257A8] rounded-full">
                <span className="text-white text-xs font-bold tracking-widest uppercase">
                  Who We Are
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-black text-[#0257A8] leading-tight">
                Engineering Excellence
                <span className="block text-[#E15F2B]">Through Innovation</span>
              </h2>

              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  AMAAR MECHTECH PVT. LTD. is a leading industrial manufacturing
                  and engineering company specializing in advanced trailer
                  manufacturing, heavy fabrication, and precision engineering
                  solutions.
                </p>
                <p className="text-gray-500">
                  With a strong commitment to quality, innovation, and
                  operational excellence, we deliver reliable manufacturing
                  solutions designed to meet the growing demands of industrial
                  and transportation sectors.
                </p>
              </div>

              <button className="inline-flex items-center gap-3 px-8 py-4 bg-[#0257A8] text-white font-bold text-sm uppercase tracking-wider rounded-full shadow-lg transition-all duration-300 hover:bg-[#E15F2B] hover:-translate-y-1 group">
                Learn More
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 2: Image Right, Content Left */}
        <div className="relative">
          {/* Decorative line */}
          <div className="absolute -bottom-6 right-12 w-0.5 h-12 bg-[#0257A8] hidden md:block" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Content */}
            <div className="order-2 lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E15F2B] rounded-full">
                <span className="text-white text-xs font-bold tracking-widest uppercase">
                  Our Commitment
                </span>
              </div>

              <h2 className="text-3xl md:text-5xl font-black text-[#0257A8] leading-tight">
                Quality & Precision
                <span className="block text-[#E15F2B]">In Every Project</span>
              </h2>

              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  Our company focuses on combining modern manufacturing
                  technology with skilled engineering expertise to create
                  high-performance industrial products.
                </p>
                <p className="text-gray-500">
                  We ensure durability, efficiency, and long-term operational
                  value through rigorous quality control and continuous
                  improvement processes.
                </p>
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-black text-[#0257A8]">500+</div>
                  <div className="text-xs text-gray-500 font-medium">
                    Projects
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-[#0257A8]">100%</div>
                  <div className="text-xs text-gray-500 font-medium">
                    Quality
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-[#0257A8]">15+</div>
                  <div className="text-xs text-gray-500 font-medium">Years</div>
                </div>
              </div>

              <button className="inline-flex items-center gap-3 px-8 py-4 bg-[#E15F2B] text-white font-bold text-sm uppercase tracking-wider rounded-full shadow-lg transition-all duration-300 hover:bg-[#0257A8] hover:-translate-y-1 group">
                Our Services
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Right: Image */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageHover
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                  hoverSrc="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
                  alt="Quality Control"
                  className="w-full h-full"
                />
                {/* Your badge remains here */}
                <div className="absolute top-4 right-4 bg-[#0257A8]/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg z-10">
                  <span className="text-white font-bold text-sm">
                    ISO Certified
                  </span>
                </div>
              </div>
              {/* Accent border */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-[#0257A8] rounded-2xl hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyIntroduction;
