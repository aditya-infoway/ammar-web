import React from 'react';
import truckImageUrl from '../assets/truckimg.png'

const AnimatedTransit = () => {
  // Dynamic CSS injection for the infinite loop track animation
  const animationStyles = `
    @keyframes trackMove {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-100%); }
    }
    @keyframes truckBob {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    @keyframes truckDrive {
      0% { transform: translateX(-300px); }
      100% { transform: translateX(calc(100vw + 300px)); }
    }
    .animate-track {
      animation: trackMove 8s linear infinite;
    }
    .animate-truck-drive {
      animation: truckDrive 12s linear infinite;
    }
    .animate-truck-bob {
      animation: truckBob 0.6s ease-in-out infinite;
    }
  `;
  return (
    <div className="w-full bg-transparent overflow-hidden py-0 flex items-center justify-center">
      {/* Injecting the custom CSS styles locally */}
      <style>{animationStyles}</style>

      {/* Main Sandbox Container */}
      <div className="relative w-full h-54 flex flex-col justify-end overflow-hidden">

        {/* ================= TRUCK LAYER ================= */}
        <div className="absolute bottom-[-76px] z-10 animate-truck-drive select-none will-change-transform">
          <div className="animate-truck-bob">
            <img
              src={truckImageUrl}
              alt="Moving Truck Container"
              className="h-82 w-auto object-contain"
            />
          </div>
        </div>

        {/* ================= TRACK / ROAD LAYER ================= */}
        <div className="relative w-full h-9 flex overflow-hidden select-none bg-zinc-800 border-t-4 border-yellow-500">

          {/* Track Segment 1 */}
          <div className="flex min-w-full items-center justify-around animate-track pr-2">
            <div className="w-full h-0.5 border-b-2 border-dashed border-zinc-400 opacity-70"></div>
          </div>

          {/* Track Segment 2 */}
          <div className="flex min-w-full items-center justify-around animate-track pr-2">
            <div className="w-full h-0.5 border-b-2 border-dashed border-zinc-400 opacity-70"></div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AnimatedTransit;