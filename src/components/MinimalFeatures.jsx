import React from "react";

const MinimalFeatures = () => {
  const cardData = [
    {
      id: 1,
      title: "Advanced Manufacturing",
      description:
        "Modern production facilities, advanced machinery, and streamlined manufacturing processes ensure precision, efficiency, and consistent product quality at every stage of production.", // Fixed typo 'evrey'
    },
    {
      id: 2,
      title: "Engineering Excellence",
      description:
        "Our experienced engineering team delivers innovative designs, customized solutions, and high-performance manufacturing standards to meet diverse industrial requirements.",
    },
    {
      id: 3,
      title: "Quality & Reliability",
      description:
        "Strict quality control procedures, material inspections, and process monitoring help us deliver durable, reliable, and industry-compliant engineering solutions.",
    },
  ];

  return (
    <section className="w-full bg-slate-50 py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {cardData.map((card) => (
            <div
              key={card.id}
              /* EXPLANATION: 
                - Added 'group' to the parent so we can safely control text changes on hover.
                - hover:bg-[#0257A8] flips the card background to your dark brand blue.
              */
              className="group bg-white border border-gray-200/80 rounded-3xl p-8 md:p-10 shadow-sm transition-all duration-300 ease-out hover:shadow-xl hover:border-[#0257A8] hover:bg-[#0257A8] flex flex-col justify-start space-y-4"
            >
              {/* Tag shifts to a lighter, glowing orange on hover */}
              <span className="text-xs font-black tracking-widest text-[#E15F2B] transition-colors duration-300 group-hover:text-[#ff7d4d]">
                // 0{card.id}
              </span>

              {/* Title flips cleanly from Brand Blue to White */}
              <h3 className="text-xl md:text-2xl font-black text-[#0257A8]  tracking-tight leading-snug transition-colors duration-300 group-hover:text-white">
                {card.title}
              </h3>

              {/* Description drops its dark gray and shifts to a clean readable light gray layout */}
              <p className="text-gray-600 font-medium text-sm md:text-base leading-relaxed transition-colors duration-300 group-hover:text-gray-200">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MinimalFeatures;