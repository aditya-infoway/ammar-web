import React from "react";
import { Truck, Ship, Box, Anchor, Layers, ShieldCheck } from "lucide-react";

const OurContainers = () => {
  // 6 Card data items with premium real Unsplash industrial imagery
  const containerCards = [
    {
      id: 1,
      name: "Truck Containers",
      image:
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
      icon: <Truck className="w-5 h-5" />,
    },
    {
      id: 2,
      name: "Cargo Containers",
      image:
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=600",
      icon: <Ship className="w-5 h-5" />,
    },
    {
      id: 3,
      name: "Commercial Transport Containers",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
      icon: <Box className="w-5 h-5" />,
    },
    {
      id: 4,
      name: "Heavy Duty Metal Containers",
      image:
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600",
      icon: <Anchor className="w-5 h-5" />,
    },
    {
      id: 5,
      name: "Custom Truck Containers",
      image:
        "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=600",
      icon: <Layers className="w-5 h-5" />,
    },
    {
      id: 6,
      name: "Insulated Containers",
      image: "https://mccontainers.com/wp-content/uploads/2020/04/web5-1.jpg",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* 1. Header Area: Centered text nested between geometric line art frames */}
        <div className="relative max-w-3xl mx-auto text-center py-6 px-4">
          {/* Decorative artistic side lines */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-[#E15F2B]" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-[#0257A8]" />
          <div className="absolute top-0 right-12 w-2 h-2 rounded-full bg-[#0257A8]" />
          <div className="absolute bottom-0 left-12 w-2 h-2 rounded-full bg-[#E15F2B]" />

          {/* Subtitle Badge */}
          <p className="text-[#E15F2B] text-xs font-black tracking-widest uppercase mb-3">
            Our Fleet & Inventory
          </p>

          {/* Heavy-Weighted Main Section Title */}
          <h2 className="text-3xl md:text-5xl font-black text-[#0257A8]  tracking-tight leading-none mb-4">
            Our <span className="text-[#E15F2B]">Containers</span>
          </h2>

          {/* Centered Section Description */}
          <p className="text-gray-600 font-medium text-base leading-relaxed">
            Explore our heavy-duty logistical container lineups. Built out of
            high-grade raw alloy and engineered specifically to withstand heavy
            transits across international boundaries.
          </p>
        </div>

        {/* 2. Artistic 6-Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {containerCards.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col items-center bg-gray-50 border-2 border-[#0257A8]/10 p-5 rounded-tl-none rounded-tr-[40px] rounded-bl-[40px] rounded-br-[40px] transition-all duration-300 hover:border-[#0257A8] hover:shadow-xl"
            >
              {/* Asymmetrical line accent hanging over the top-left unrounded sharp edge */}
              <div className="absolute -top-0.5 left-0 w-12 h-0.75 bg-[#E15F2B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 left-0 w-0.75 h-12 bg-[#E15F2B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Image Container (Maintains matching asymmetric rounding matrix) */}
              <div className="w-full aspect-4/3 bg-gray-200 overflow-hidden rounded-tl-none rounded-tr-4xl rounded-bl-4xl rounded-br-4xl relative">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Floating Action Brand Icon Tag inside Image */}
                <div className="absolute bottom-4 right-4 bg-[#0257A8] text-white p-2.5 rounded-full shadow-md group-hover:bg-[#E15F2B] transition-colors duration-300">
                  {card.icon}
                </div>
              </div>

              {/* Card Label Component - Below the Image */}
              <div className="w-full text-center pt-5 pb-2">
                <h3 className="text-lg font-black  tracking-wider text-[#0257A8] group-hover:text-[#E15F2B] transition-colors duration-200">
                  {card.name}
                </h3>
                {/* Subtle design block under text label */}
                <div className="w-6 h-0.75 bg-[#0257A8] mx-auto mt-2 rounded-full transition-all duration-300 group-hover:w-16 group-hover:bg-[#E15F2B]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurContainers;
