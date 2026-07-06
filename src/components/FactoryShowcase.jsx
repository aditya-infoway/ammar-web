import React from 'react';

const FactoryShowcase = () => {
  // 6 Premium, high-resolution industrial and factory production images
  const showcaseImages = [
    { id: 1, url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600", alt: "Robotic Assembly Automation Line" },
    { id: 2, url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600", alt: "Industrial Steel Cutting Facility" },
    { id: 3, url: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&q=80&w=600", alt: "Precision Heavy Duty Welding Bay" },
    { id: 4, url: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=600", alt: "Raw Material Component Storage Hub" },
    { id: 5, url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600", alt: "Structural Engineering Plant Complex" },
    { id: 6, url: "https://images.unsplash.com/photo-1501516069922-a9982bd6f3bd?auto=format&fit=crop&q=80&w=600", alt: "Quality Inspection Hardware Lab" }
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24 overflow-hidden relative">
      
      {/* Seamless Smooth Marquee Animation Loop Injector */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
        /* Hover pause property removed to ensure continuous looping movement */
      `}} />

      <div className="w-full space-y-12">
        
        {/* 1. Header Area: Centered Title and Exactly 2 Lines of Description */}
        <div className="max-w-3xl mx-auto text-center px-6 space-y-3">
          <p className="text-[#E15F2B] text-xs font-black tracking-widest uppercase">
            FACTORY SHOWCASE
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0257A8]  tracking-tight leading-none">
            Inside Our <span className="text-[#E15F2B]"> Manufacturing Facility </span>      
          </h2>
          <p className="text-gray-600 font-medium text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Walk through our welding bays, steel assembly lines, and quality inspection zones where every AMAAR MECHTECH container is built.
          </p>
        </div>

        {/* 2. Infinite Loop Moving Marquee Runway Panel */}
        <div className="w-full relative py-4 bg-slate-50 border-y border-gray-100 flex items-center overflow-hidden">
          
          {/* Subtle Ambient Vignette Shadows on Left & Right Sides for Visual Depth */}
          <div className="absolute top-0 left-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none hidden md:block" />
          <div className="absolute top-0 right-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none hidden md:block" />

          {/* Scrolling Continuous Container Frame */}
          <div className="animate-marquee-slow">
            
            {/* Track 1: First Rendering of the 6 Images */}
            <div className="flex gap-6 pr-6">
              {showcaseImages.map((img) => (
                <div 
                  key={`track1-${img.id}`}
                  className="w-70 md:w-95 aspect-16/10 overflow-hidden bg-gray-200 border-4 border-[#0257A8] rounded-[24px] shadow-md transition-all duration-300 hover:border-[#E15F2B] hover:shadow-lg shrink-0"
                >
                  <img 
                    src={img.url} 
                    alt={img.alt} 
                    className="w-full h-full object-cover pointer-events-none" 
                  />
                </div>
              ))}
            </div>

            {/* Track 2: Identical Twin Loop to eliminate cut-off transitions */}
            <div className="flex gap-6 pr-6" aria-hidden="true">
              {showcaseImages.map((img) => (
                <div 
                  key={`track2-${img.id}`}
                  className="w-70 md:w-95 aspect-16/10 overflow-hidden bg-gray-200 border-4 border-[#0257A8] rounded-[24px] shadow-md transition-all duration-300 hover:border-[#E15F2B] hover:shadow-lg shrink-0"
                >
                  <img 
                    src={img.url} 
                    alt={img.alt} 
                    className="w-full h-full object-cover pointer-events-none" 
                  />
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FactoryShowcase;