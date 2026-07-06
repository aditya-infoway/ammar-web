import React, { useState, useEffect } from 'react';
import { Quote, Star } from 'lucide-react';
import Happy from "../assets/Happyness.png";

const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const reviewData = [
    {
      id: 1,
      quote: "AMAAR MECHTECH delivered our heavy distribution flatbed trailers ahead of schedule. The structural integrity of the steel frames and precision welding alignment easily outclasses standard market alternatives.",
      author: "Robert Vance",
      role: "Logistics Director, Global Freight Corp",
      rating: 5
    },
    {
      id: 2,
      quote: "The custom cargo box fabrications we ordered match our exact structural stress tolerances. Their engineering team's attention to micron-level accuracy during laser cutting was highly impressive.",
      author: "Malik Al-Sayed",
      role: "Operations Chief, Intermodal Transit Systems",
      rating: 5
    },
    {
      id: 3,
      quote: "Our fleet modding requirements were highly technical, demanding ballistics-tested wall reinforcements. This squad executed the sheathing blueprints with flawless quality control compliance.",
      author: "Marcus Thorne",
      role: "Infrastructure Lead, Secure Transport Solutions",
      rating: 5
    }
  ];

  // Continuous auto-playing loop for the single review container frame
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prevIdx) => (prevIdx + 1) % reviewData.length);
    }, 5000); // Transitions to the next review smoothly every 5 seconds

    return () => clearInterval(timer);
  }, [reviewData.length]);

  return (
    <section className="w-full bg-white py-16 md:py-8 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-16">
        
        {/* CENTERED MAIN SECTION TITLE */}
        <div className="text-center space-y-3 w-full">
          <p className="text-[#E15F2B] text-xs font-black tracking-widest uppercase bg-[#E15F2B]/10 px-4 py-1.5 rounded-full inline-block">
            Client Validation
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-[#0257A8]  tracking-tight">
            What Our <span className="text-[#E15F2B]">Client Say</span>
          </h2>
        </div>

        {/* INTERACTIVE SPLIT TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">
          
          {/* LEFT SIDE: Dynamic Proper Card Cover Layout Frame */}
          <div className="lg:col-span-6 bg-slate-50  border-[6px] border-blue-600  shadow-xl rounded-4xl p-8 md:p-12 flex flex-col justify-between min-h-105 relative transition-all duration-300 hover:shadow-2xl">
            
            {/* Background Decorative Large Quote Graphic Accent */}
            <Quote className="w-24 h-24 text-[#0257A8]/5 absolute top-6 right-8 pointer-events-none" />

            <div className="space-y-6">
              {/* Star Rating Render Track */}
              <div className="flex gap-1">
                {[...Array(reviewData[activeIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E15F2B] text-[#E15F2B]" />
                ))}
              </div>

              {/* DYNAMIC TRANSITION CONTAINER BOX - Text Content crossfades natively */}
              <div key={activeIdx} className="space-y-6 animate-fadeIn transition-opacity duration-500 ease-in-out">
                {/* The Active Review Text Block */}
                <p className="text-gray-700 font-medium text-lg md:text-xl leading-relaxed italic">
                  "{reviewData[activeIdx].quote}"
                </p>

                {/* Author Profile Metadata Deck */}
                <div className="pt-4 border-t border-gray-200/80 flex flex-col">
                  <h4 className="text-lg font-black text-[#0257A8] uppercase tracking-wide">
                    {reviewData[activeIdx].author}
                  </h4>
                  <p className="text-xs text-gray-500 font-bold tracking-wider uppercase mt-1">
                    {reviewData[activeIdx].role}
                  </p>
                </div>
              </div>
            </div>

            {/* STEP SLIDER INDEX DOT INDICATORS INSIDE CARD */}
            <div className="flex gap-2.5 pt-8">
              {reviewData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)} // Allows manual switching directly if a user clicks a dot
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIdx ? 'w-10 bg-[#0257A8]' : 'w-2 bg-gray-200 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* RIGHT SIDE: Heavy Industrial 600x600 Fitted Panel Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
            {/* Configured aspect-square container framework matching 600x600 size constraints layout */}
            <div className="relative w-full max-w-137.5 aspect-square p-3 bg-slate-50 border border-gray-100 rounded-4xl shadow-xl">
              
              {/* Technical Alignment Orange/Blue Corner Borders */}
              <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-[#E15F2B] rounded-tr-4xl translate-x-1 -translate-y-1" />
              <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-[#0257A8] rounded-bl-4xl -translate-x-1 translate-y-1" />
              
              {/* Static Industrial Hero Image Wrapper Panel */}
              <div className="w-full h-full rounded-3xl overflow-hidden bg-gray-950">
                <img 
                  src={Happy} 
                  alt="Amaar Mechtech Certified Quality Heavy Manufacturing Logistics Plant" 
                  className="w-full h-full object-cover opacity-90 object-center transition-all duration-500"
                />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;