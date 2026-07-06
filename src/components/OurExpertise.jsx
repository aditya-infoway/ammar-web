import React, { useState } from "react";
import {
  ChevronRight,
  ShieldCheck,
  Cpu,
  Anchor,
  Disc,
  Layers,
  Construction,
  Settings,
} from "lucide-react";

const OurExpertise = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const expertiseData = [
    {
      id: "01",
      title: "Trailer Manufacturing",
      icon: <Construction className="w-5 h-5" />,
      desc: "Custom-built heavy distribution flatbeds and multi-axle carrier units engineered for cross-continental freight corridors.",
      image:
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "02",
      title: "Heavy Fabrication",
      icon: <Layers className="w-5 h-5" />,
      desc: "High-cube corrugated steel structures optimized for extreme environmental resistance and secure intermodal transit loops.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "03",
      title: "Industrial Engineering",
      icon: <Settings className="w-5 h-5" />,
      desc: "Precision stress-load distribution frames built from structural alloys to maximize payload limits safely.",
      image:
        "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "04",
      title: "Structural Fabrication",
      icon: <Cpu className="w-5 h-5" />,
      desc: "Advanced thermal insulated containment framing designed for cold-chain logistic arrays and sensitive payload protection.",
      image: "https://baraqsteel.com/blog/wp-content/uploads/2023/04/steel.jpg",
    },
    {
      id: "05",
      title: "Precision Manufacturing",
      icon: <Disc className="w-5 h-5" />,
      desc: "Structural reinforced retrofitting for special-purpose transport machinery, defense layout gear, and site storage units.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "06",
      title: "Custom Engineering Solutions",
      icon: <Anchor className="w-5 h-5" />,
      desc: "Anti-corrosive marine-grade zinc oxide sealed foundations engineered for long-term ocean cargo exposures.",
      image:
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "07",
      title: "Smart Manufacturing Systems",
      icon: <ShieldCheck className="w-5 h-5" />,
      desc: "High-impact ballistics-tested wall reinforcements intended for ultra-secure tactical cargo or severe industrial sectors.",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-8 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="mb-16 space-y-3 text-center">
          <p className="text-[#E15F2B] text-xs font-black tracking-widest uppercase">
            Core Competencies
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-[#0257A8] tracking-tight">
            Our Expertise We{" "}
            <span className="text-[#E15F2B]">Specialize In</span>
          </h2>
        </div>

        {/* INTERACTIVE WORKSPACE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* LEFT SIDE: 7 Interactive Point Selectors */}
          <div className="lg:col-span-6 space-y-2 ">
            {expertiseData.map((item, index) => {
              const isActive = index === activeIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(index)}
                  onMouseEnter={() => setActiveIdx(index)}
                  className={`w-full flex items-center justify-between text-left border-l-4 rounded-r-xl border transition-all duration-300 ease-in-out ${
                    isActive
                      ? "bg-slate-50 border-[#0257A8] shadow-md pl-7 pr-5 py-5"
                      : "bg-white border-gray-200 hover:border-[#0257A8] hover:shadow-sm hover:bg-slate-50/50 px-5 py-5"
                  }`}
                >
                  <div className="flex items-start gap-5 mr-4 w-full ">
                    <span
                      className={`text-xs font-black tracking-wider pt-0.5 transition-colors duration-300 ${isActive ? "text-[#E15F2B]" : "text-gray-400"}`}
                    >
                      {item.id}
                    </span>

                    <div
                      className={`p-3 rounded-xl transition-colors duration-300 shrink-0 ${isActive ? "bg-[#0257A8] text-white" : "bg-gray-100 text-gray-500"}`}
                    >
                      {item.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        className={`text-base md:text-lg font-black  tracking-wide transition-colors duration-200 ${isActive ? "text-[#0257A8]" : "text-gray-700"}`}
                      >
                        {item.title}
                      </h3>
                      {/* 
                        FIX: Instead of toggling max-h (which causes layout jerk by changing item height),
                        we always render the desc at full height but fade opacity in/out.
                        This way no items shift position — only color changes.
                      */}
                      <p
                        className="text-xs md:text-sm text-gray-500 font-medium leading-relaxed mt-1 transition-opacity duration-300 ease-in-out"
                        style={{ opacity: isActive ? 1 : 0 }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-all duration-300 ${isActive ? "text-[#E15F2B] translate-x-1" : "text-gray-300"}`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end items-center h-full lg:sticky lg:top-8">
            <div className="relative w-full max-w-162.5 aspect-10/14 p-4 bg-slate-50 border border-gray-200/60 rounded-[36px] shadow-sm">
              {/* Technical Targeting Reticle Corners */}
              <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-[#0257A8] rounded-tl-2xl -translate-x-1 -translate-y-1" />
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-[#E15F2B] rounded-br-2xl translate-x-1 translate-y-1" />

              {/* Central Dynamic Container */}
              <div className="w-full h-full rounded-[28px] overflow-hidden relative shadow-inner bg-gray-900 group">
                <img
                  src={expertiseData[activeIdx].image}
                  alt={expertiseData[activeIdx].title}
                  className="w-full h-full object-cover opacity-90 transition-all duration-500"
                />

                {/* Floating Technical HUD Badge Overlay */}
                <div className="absolute bottom-5 left-5 bg-black/70 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-white flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black tracking-widest uppercase text-gray-300">
                    EXP.VIEW // SPEC_{expertiseData[activeIdx].id}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurExpertise;
