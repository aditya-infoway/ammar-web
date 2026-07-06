import React from "react";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";
// Importing professional icons from react-icons
import {
  FaUserTie,
  FaEye,
  FaBullseye,
  FaAward,
  FaLocationDot,
  FaGear,
  FaTruckFront,
} from "react-icons/fa6";

const AboutUs = () => {
  // Mock Timeline data for "Journey of AMAAR"
  const timelineData = [
    {
      year: "2020",
      title: "Company Inception",
      desc: "AMAAR MECHTECH was founded with a vision to revolutionize heavy transport manufacturing, establishing our primary fabrication unit.",
    },
    {
      year: "2022",
      title: "Infrastructure Expansion",
      desc: "Upgraded our production facilities with advanced automated machinery to increase output and enhance manufacturing precision.",
    },
    {
      year: "2024",
      title: "Global Certifications",
      desc: "Achieved international quality benchmarks and safety standards certifications, launching product distributions across new sectors.",
    },
    {
      year: "2026",
      title: "Industry Leadership",
      desc: "Now leading as a top-tier customized solution provider for trailers, tippers, bulkers, and advanced transport frameworks.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-800 selection:bg-[#E15F2B]/20 overflow-x-hidden">
      {/* Breadcrumb Header Section */}
      <PageHeaderBreadcrumb pageTitle="ABOUT US" />

      {/* PAGE CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-24">
        {/* SECTION 1: LOGO & COMPANY INFO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 md:p-12 rounded-3xl shadow-sm  border-3 border-[#0257A8]  hover:shadow-xl hover:border-slate-200 transition-all duration-500 transform hover:-translate-y-1">
          {/* Left Column: Segmented/Broken Arcs with Infinite Counter-Rotations */}
          <div className="lg:col-span-5 flex items-center justify-center py-6">
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center group">
              {/* Outer Orange Segmented Arc (Clockwise) */}
              <div className="absolute inset-0 border-y-4 border-x-transparent border-solid border-[#E15F2B] rounded-full animate-[spin_10s_linear_infinite]" />

              {/* Inner Blue Segmented Arc (Counter-Clockwise) */}
              <div className="absolute inset-6 border-x-4 border-y-transparent border-solid border-[#0257A8] rounded-full animate-[spin_6s_linear_infinite_reverse]" />

              {/* Central Core Logo Box - Scaling Hover Effect */}
              <div className="absolute inset-12 bg-gradient-to-tr from-[#0257A8] to-[#0257A8]/90 rounded-full shadow-2xl flex flex-col items-center justify-center text-white p-4 border-4 border-white transform group-hover:scale-105 transition-transform duration-500 z-10">
                <FaTruckFront className="text-2xl md:text-3xl mb-1 text-[#E15F2B] animate-pulse" />
                <span className="text-2xl md:text-3xl font-black tracking-wider uppercase">
                  AMAAR
                </span>
                <div className="w-12 h-[3px] bg-[#E15F2B] my-1.5 rounded-full" />
                <span className="text-[10px] tracking-widest text-slate-200 font-bold">
                  MECHTECH
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Company Info text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest text-[#E15F2B] uppercase bg-[#E15F2B]/10 px-3 py-1 rounded-full">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0257A8] tracking-tight">
                Company <span className="text-[#E15F2B]">Info</span>
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              Looking for Trailers, Tippers, Containers, Bulkers, Semi Low Bed
              Trailers or customized transport solutions?{" "}
              <strong className="text-[#0257A8] font-bold">
                AMAAR MECHTECH PVT. LTD.
              </strong>{" "}
              delivers cutting-edge structural engineering built to withstand
              the toughest industrial challenges.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We pride ourselves on high-precision builds, leveraging premium
              raw materials, industry-validated safety metrics, and an
              experienced engineering workforce to construct vehicles that move
              your business forward safely and reliably.
            </p>
            <div className="pt-2">
              <span className="inline-block h-1.5 w-24 bg-[#E15F2B] rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* SECTION 2: JOURNEY OF AMAAR (Vertical Dynamic Timeline) */}
        <section className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold tracking-widest text-[#E15F2B] uppercase bg-[#E15F2B]/10 px-3 py-1 rounded-full">
              Our Progress Track
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#0257A8]">
              Journey of <span className="text-[#E15F2B]">AMAAR</span>
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0">
            {/* Main Vertical Spine Line */}
            <div className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-1 bg-[#0257A8] transform sm:-translate-x-1/2 rounded-full opacity-30" />

            {/* Timeline Items Loop */}
            <div className="space-y-12">
              {timelineData.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={index}
                    className={`relative flex flex-col sm:flex-row items-start ${isEven ? "sm:flex-row-reverse" : ""}`}
                  >
                    {/* Center Node Indicator Bullet */}
                    <div className="absolute left-3 sm:left-1/2 w-6 h-6 rounded-full bg-white border-4 border-[#E15F2B] transform -translate-x-[11px] sm:-translate-x-1/2 top-5 z-10 shadow-md transition-colors duration-300" />

                    {/* Side Spacer Box for desktop layout */}
                    <div className="w-full sm:w-1/2" />

                    {/* Content Box Content */}
                    <div className="w-full sm:w-1/2 pl-8 sm:pl-0 sm:px-8 relative">
                      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-[#0257A8]/30 transition-all duration-300 transform hover:-translate-y-1.5 group cursor-pointer relative overflow-hidden">
                        {/* Visual corner badge design anchor */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[#0257A8]/5 rounded-bl-full pointer-events-none group-hover:bg-[#E15F2B]/10 transition-colors duration-300 flex items-center justify-center pl-6 pb-6 text-slate-300 group-hover:text-[#E15F2B]/30">
                          <FaGear className="text-2xl animate-[spin_20s_linear_infinite]" />
                        </div>

                        <span className="inline-block text-sm font-black text-[#E15F2B] bg-[#E15F2B]/10 px-3 py-1 rounded-md mb-3 group-hover:bg-[#E15F2B] group-hover:text-white transition-colors duration-300">
                          {item.year}
                        </span>
                        <h3 className="text-xl font-bold text-[#0257A8] mb-2 group-hover:text-[#E15F2B] transition-colors duration-200">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pb-10 mb-0">
          <div className="flex justify-center">
            <img src="/assets/images/amaar-img.png" alt="" />
          </div>
        </section>

        {/* SECTION 3: FOUNDER INFORMATION */}
        <section className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 space-y-8 hover:shadow-xl hover:border-slate-200 transition-all duration-500 transform hover:-translate-y-1">
          <div className="border-b border-slate-100 pb-4 flex items-center space-x-3">
            <div className="p-3 bg-[#0257A8]/10 rounded-xl text-xl text-[#0257A8]">
              <FaUserTie />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-[#E15F2B] uppercase">
                Leadership Profile
              </span>
              <h2 className="text-3xl font-extrabold text-[#0257A8]">
                Founder <span className="text-[#E15F2B]">Information</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Founder Image Block */}
            <div className="md:col-span-4 flex justify-center">
              <div className="w-full max-w-[260px] aspect-[4/5] bg-gradient-to-b from-slate-100 to-slate-200 border-4 border-[#0257A8] rounded-2xl overflow-hidden shadow-inner flex items-center justify-center relative group">
                <div className="text-center text-slate-400 p-4 transition-transform duration-500 group-hover:scale-110">
                  <FaUserTie className="text-5xl mx-auto mb-2 text-slate-300 group-hover:text-[#0257A8]/40 transition-colors duration-300" />
                  <span className="text-xs uppercase tracking-wider font-bold block text-slate-500">
                    Founder Photograph
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0257A8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

            {/* Founder Descriptive Bio */}
            <div className="md:col-span-8 space-y-4">
              <h3 className="text-2xl font-bold text-slate-800">
                Visionary Leadership
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our founding governance structure anchors itself on delivering
                mechanical durability alongside modular design compliance. With
                deep technical acumen within industrial engineering setups, our
                management ensures that safety margins exceed client guidelines.
              </p>
              <blockquote className="border-l-4 border-[#E15F2B] pl-4 italic text-slate-700 font-medium bg-slate-50 py-4 pr-4 rounded-r-xl transition-colors duration-300 hover:bg-slate-100">
                "Engineering excellence isn't simply about forming steel
                structures; it requires building durable infrastructure assets
                that secure long-term industrial operations."
              </blockquote>
            </div>
          </div>
        </section>

        {/* SECTION 4: VISION, MISSION, GOAL (3 Column Cards Grid) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Vision Card */}
          <div className="bg-white p-8 rounded-2xl border-t-4 border-[#0257A8] shadow-sm hover:shadow-xl hover:-translate-y-2 border border-slate-100 transition-all duration-300 flex flex-col space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#0257A8]/10 flex items-center justify-center text-xl text-[#0257A8] group-hover:bg-[#0257A8] group-hover:text-white transition-colors duration-300">
              <FaEye />
            </div>
            <h3 className="text-xl font-bold text-[#0257A8] uppercase tracking-wide group-hover:text-[#E15F2B] transition-colors duration-300">
              Vision
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed flex-1">
              To establish global benchmarks within custom mechanical design
              ecosystems, becoming the premium standard for logistics
              automation.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-white p-8 rounded-2xl border-t-4 border-[#E15F2B] shadow-sm hover:shadow-xl hover:-translate-y-2 border border-slate-100 transition-all duration-300 flex flex-col space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#E15F2B]/10 flex items-center justify-center text-xl text-[#E15F2B] group-hover:bg-[#E15F2B] group-hover:text-white transition-colors duration-300">
              <FaBullseye />
            </div>
            <h3 className="text-xl font-bold text-[#E15F2B] uppercase tracking-wide group-hover:text-[#0257A8] transition-colors duration-300">
              Mission
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed flex-1">
              Deploying lean manufacturing protocols to engineer secure,
              efficient trailers and structures that scale industrial cargo
              assets safely.
            </p>
          </div>

          {/* Goal Card */}
          <div className="bg-white p-8 rounded-2xl border-t-4 border-[#0257A8] shadow-sm hover:shadow-xl hover:-translate-y-2 border border-slate-100 transition-all duration-300 flex flex-col space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#0257A8]/10 flex items-center justify-center text-xl text-[#0257A8] group-hover:bg-[#0257A8] group-hover:text-white transition-colors duration-300">
              <FaAward />
            </div>
            <h3 className="text-xl font-bold text-[#0257A8] uppercase tracking-wide group-hover:text-[#E15F2B] transition-colors duration-300">
              Goal
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed flex-1">
              Achieve zero production downtime across operational setups while
              delivering custom parts validation arrays for diverse logistical
              fleets.
            </p>
          </div>
        </section>

        {/* SECTION 5: GEOGRAPHIC WORKSPACE MAP EMBED */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#0257A8] uppercase tracking-wider flex items-center gap-2">
              <FaLocationDot className="text-[#E15F2B] animate-bounce" /> Our
              Facility <span className="text-[#E15F2B]">Footprint</span>
            </h3>
            <p className="text-xs text-slate-500 pl-6">
              Operational Manufacturing Hub Locator Map
            </p>
          </div>

          {/* Map Box container */}
          <div className="w-full h-72 md:h-96 bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden relative shadow-inner hover:shadow-md transition-shadow duration-300 group">
            {/* Clean grid background to simulate placeholder map layout */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#0257A8_1px,transparent_1px)] bg-size-[16px_16px]" />

            {/* Map graphical placeholder labels */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center text-2xl text-[#E15F2B] transition-transform duration-500 group-hover:scale-110 z-10">
                <FaLocationDot className="animate-pulse" />
              </div>
              <h4 className="font-bold text-slate-700 text-lg mt-3">
                Industrial Plant Map Interface
              </h4>
              <p className="text-sm text-slate-500 max-w-sm mt-1">
                [Replace this container with your live Google Maps iframe or
                Leaflet map instantiation layout]
              </p>
            </div>

            {/* Outer accent borders matching design theme elements */}
            <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg text-xs font-bold shadow-md border border-slate-100 text-[#0257A8] transform group-hover:translate-x-1 transition-transform duration-300">
              Factory Location Base
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
