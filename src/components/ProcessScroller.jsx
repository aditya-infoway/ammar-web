import React, { useState, useEffect, useRef } from 'react';

const ProcessScroller = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const processSteps = [
    {
      id: "01",
      subtitle: "MANUFACTURING PROCESS",
      title: "Design Planning",
      description: "Engineering team finalizes dimensions, load targets, and operational constraints for every trailer and container build.",
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "02",
      subtitle: "MANUFACTURING PROCESS",
      title: "Material Cutting",
      description: "CNC cutting lines process heavy steel plates and structural members for precise assembly with minimal wastage.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "03",
      subtitle: "MANUFACTURING PROCESS",
      title: "Welding Structure",
      description: "Skilled welders and jig fixtures create reinforced chassis and body structures for long-haul industrial performance.",
      image: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "04",
      subtitle: "MANUFACTURING PROCESS",
      title: "Paint & Finishing",
      description: "Surface preparation, anti-corrosion coating, and premium finish layers protect the body against harsh operating environments.",
      image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "05",
      subtitle: "MANUFACTURING PROCESS",
      title: "Quality Inspection",
      description: "Every unit is audited for weld quality, dimensional consistency, and finish standards before release to dispatch.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "06",
      subtitle: "MANUFACTURING PROCESS",
      title: "Final Delivery",
      description: "Completed units are documented, dispatched, and handed over with build records for fleet-ready deployment.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      const scrolledPastTop = -rect.top;
      
      const progress = Math.min(Math.max(scrolledPastTop / totalHeight, 0), 1);
      const stepIndex = Math.min(Math.floor(progress * processSteps.length), processSteps.length - 1);
      setActiveIndex(stepIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [processSteps.length]);

  return (
    <section ref={containerRef} className="relative w-full h-[500vh] bg-[#0257A8]">
      
      {/* Sticky Frame Canvas Viewport */}
      <div className="sticky top-0 w-full h-screen flex flex-col justify-between overflow-hidden px-8 md:px-20 py-16">
        
        {/* Main Split Layout Grid - Added extra vertical breathing room */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center my-auto w-full max-w-7xl mx-auto">
          
          {/* LEFT SIDE: Dynamic Typography Text Content Block */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-center min-h-87.5">
            
            {/* Step Subtitle Tag */}
            <div className="flex items-center gap-4">
              <span className="text-[#E15F2B] font-black text-xs uppercase tracking-widest bg-[#E15F2B]/10 px-4 py-1.5 rounded-full">
                {processSteps[activeIndex].subtitle}
              </span>
              <span className="text-white/80 font-bold text-sm tracking-wider">
                {processSteps[activeIndex].id} / 06
              </span>
            </div>

            {/* Heavy-Weight Blueprint Process Title - Changed text color to white for dark mode contrast */}
            <h2 className="text-4xl md:text-6xl font-black text-white  tracking-tight transition-all duration-300">
              {processSteps[activeIndex].title}
            </h2>

            {/* Dynamic Step Context Content - Shifted to a bright readable gray tint */}
            <p className="text-white/80 font-medium text-base md:text-lg leading-relaxed max-w-xl transition-all duration-300">
              {processSteps[activeIndex].description}
            </p>
          </div>

          {/* RIGHT SIDE: Artistically Skewed, Non-Square Geometric Image Panel Frame */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-162.5 aspect-4/4 bg-gray-800 border-[6px] border-[#E15f2B] rounded-[36px] overflow-hidden shadow-2xl transform skew-y-2 -rotate-3 translate-y-2 -translate-x-2 transition-transform duration-500 ease-out hover:rotate-0 hover:skew-y-0 hover:translate-y-0 hover:translate-x-0">
              
              {/* Asymmetric Floating Step Plate Tag */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#E15F2B] rounded-bl-3xl z-10 flex items-center justify-center text-white font-black text-xl shadow-md transform skew-x-3">
                {processSteps[activeIndex].id}
              </div>
              
              {/* The Inner Image asset component */}
              <img 
                src={processSteps[activeIndex].image} 
                alt={processSteps[activeIndex].title}
                className="w-full h-full object-cover opacity-95 transition-transform duration-700"
              />
            </div>
          </div>

        </div>

        {/* BOTTOM STEP METRIC PROGRESS BAR TRACK */}
        <div className="w-full max-w-7xl mx-auto pt-8 ">
          <div className="flex justify-between text-[10px] font-black tracking-widest text-[#E15f2B] mb-3 uppercase">
            <span>Operational Pathway Matrix</span>
            <span>Current Node Connection</span>
          </div>
          
          {/* Main Solid Track Bar System — Set over dark gray container background track */}
          <div className="w-full h-1.5 bg-white rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-[#E15f2B] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${((activeIndex + 1) / processSteps.length) * 100}%` }}
            />
          </div>

          {/* Active Label Checkpoints - Modified active step highlights to white text */}
          <div className="grid grid-cols-6 gap-2 pt-4">
            {processSteps.map((step, idx) => (
              <div 
                key={step.id} 
                className={`text-center transition-all duration-300 ${
                  idx <= activeIndex ? 'text-white font-black opacity-100' : 'text-[#E15f2B] font-medium'
                }`}
              >
                <div className="text-[11px] tracking-wider block md:hidden">
                  {step.id}
                </div>
                <div className="text-[10px] uppercase tracking-widest hidden md:block truncate">
                  {step.title}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProcessScroller;