import React from 'react';

const AutoMovingPageHeader = ({ pageTitle = "CONTACT" }) => {
    return (
        <div className="w-full bg-transparent font-sans py-4 md:py-8 flex flex-col items-center overflow-hidden px-4">

            {/* Responsive Keyframe: Reduced mobile sway to prevent screen clipping */}
            <style>{`
                @keyframes halanchaln {
                    0% { transform: translateX(-4px) rotate(-0.3deg); }
                    50% { transform: translateX(4px) rotate(0.3deg); }
                    100% { transform: translateX(-4px) rotate(-0.3deg); }
                }
                @media (min-width: 768px) {
                    @keyframes halanchaln {
                        0% { transform: translateX(-8px) rotate(-0.5deg); }
                        50% { transform: translateX(8px) rotate(0.5deg); }
                        100% { transform: translateX(-8px) rotate(-0.5deg); }
                    }
                }
                .animate-sway {
                    animation: halanchaln 4s ease-in-out infinite;
                    transform-origin: top center;
                }
            `}</style>

            {/* 1. Top Horizontal Support Bar */}
            <div className="w-full max-w-4xl h-2 md:h-3 bg-[#0257A8] rounded-full relative z-10" />

            {/* 2. Structural Hanging Area + Animation */}
            <div className="w-full max-w-4xl relative flex flex-col items-center animate-sway">

                {/* Responsive Support Lines: Scaled down height and spacing for mobile */}
                <div className="flex justify-between w-full px-8 md:px-16 -mt-1 md:-mt-2">
                    {/* Left Line */}
                    <div className="w-[2px] md:w-[3px] h-8 md:h-14 bg-[#0257A8] relative" />

                    {/* Right Line */}
                    <div className="w-[2px] md:w-[3px] h-8 md:h-14 bg-[#0257A8]" />
                </div>

                {/* 3. Main Big Box: Fluid height, dynamic borders, and mobile responsive scale */}
                <div className="w-full flex items-stretch h-20 sm:h-24 md:h-32 bg-white border-2 md:border-4 border-[#0257A8] rounded-xl md:rounded-2xl shadow-lg md:shadow-xl overflow-hidden">

                    {/* Center Text Area - Fluid typography scaling dynamically from mobile to desktop */}
                    <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-white to-gray-50 px-4 md:px-6">
                        <h1 className="text-xl sm:text-3xl md:text-5xl font-black tracking-wider md:tracking-widest text-[#E15F2B] select-none uppercase text-center break-words max-w-full">
                            {pageTitle}
                        </h1>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AutoMovingPageHeader;