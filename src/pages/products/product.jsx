import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Award,
  ShieldCheck,
  Wrench,
  Settings,
  Truck,
  Clock,
  Headphones,
  Zap,
  Box,
  Globe,
  Star,
  Factory,
} from "lucide-react";

// --- 1. IMPORT IMAGES ---
import factoryImage03 from "/assets/images/factory-image-03.jpg";
import factoryImage05 from "/assets/images/factory-image-05.jpg";
import factoryImage15 from "/assets/images/factory-image-15.jpg";
import factoryImage20 from "/assets/images/factory-image-20.jpg";
import factoryImage17 from "/assets/images/factory-image-17.jpg";
import factoryImage18 from "/assets/images/factory-image-18.jpg";

// --- 2. SIMPLIFIED PRODUCT DATA ---
const productsData = [
  {
    id: "01",
    slug: "tipper-solutions",
    title: "Tipper Solutions",
    description:
      "Heavy-duty tipper solutions designed for construction, mining, infrastructure, and bulk material transportation.",
    image: factoryImage03,
    icon: <Truck className="w-5 h-5" />,
  },
  {
    id: "02",
    slug: "tip-trailer",
    title: "Tip Trailer",
    description:
      "Advanced tip trailer systems built for bulk transportation with faster unloading efficiency and reduced operational downtime.",
    image: factoryImage05,
    icon: <Settings className="w-5 h-5" />,
  },
  {
    id: "03",
    slug: "flat-bed-trailer",
    title: "Flat Bed Trailer",
    description:
      "Versatile flatbed trailers designed for transporting machinery, industrial equipment, containers, steel structures, and oversized cargo.",
    image: factoryImage15,
    icon: <Box className="w-5 h-5" />,
  },
  {
    id: "04",
    slug: "hydraulic-axle-trailer",
    title: "Hydraulic Axle Trailer",
    description:
      "Engineered for transporting oversized and heavy industrial equipment with advanced hydraulic suspension technology.",
    image: factoryImage20,
    icon: <Wrench className="w-5 h-5" />,
  },
  {
    id: "05",
    slug: "skeletal-trailer",
    title: "Skeletal Trailer",
    description:
      "Specialized container transportation trailers designed for logistics and shipping operations.",
    image: factoryImage17,
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    id: "06",
    slug: "side-wall-trailer",
    title: "Side Wall Trailer",
    description:
      "Reliable side wall trailers suitable for transporting industrial goods, agricultural products, and commercial cargo.",
    image: factoryImage18,
    icon: <Box className="w-5 h-5" />,
  },
  {
    id: "07",
    slug: "bulker-solutions",
    title: "Bulker Solutions",
    description:
      "High-capacity bulk transportation solutions designed for cement, fly ash, powder, grain, and industrial material handling.",
    image: factoryImage05,
    icon: <Truck className="w-5 h-5" />,
  },
];

// --- 3. VALUE PROPOSITIONS (for the "Why Us" section) ---
const valueProps = [
  {
    title: "Advanced Engineering",
    desc: "Optimized structural architecture for premium performance.",
    icon: Settings,
  },
  {
    title: "Precision Manufacturing",
    desc: "Built with high-tolerance fabrication and modern machinery.",
    icon: Wrench,
  },
  {
    title: "High Load Capacity",
    desc: "Engineered to withstand heavy structural stresses effortlessly.",
    icon: ShieldCheck,
  },
  {
    title: "Industry-Compliant Standards",
    desc: "100% adherence to rigorous transport regulatory bodies.",
    icon: Award,
  },
  {
    title: "Custom-Built Solutions",
    desc: "Tailored dimensions and system configurations per fleet.",
    icon: Box,
  },
  {
    title: "Long Service Life",
    desc: "Premium grade steels and treatments ensure multi-decade usage.",
    icon: Clock,
  },
  {
    title: "Reliable Performance",
    desc: "Tested through demanding environments to reduce downtime.",
    icon: Zap,
  },
  {
    title: "Nationwide Support",
    desc: "Committed service network to keep operations running smoothly.",
    icon: Headphones,
  },
];

const ProductShowcase = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* --- HERO HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0257A8] mb-4">
            Produ<span className="text-[#E15f2B]">cts</span>
          </h1>
          <p className="text-gray-600 text-lg">
            The right trailer for transport tasks – from tipper solutions to
            bulk transport: our reliable and innovative solutions support you in
            your daily transport operations.
          </p>
        </div>

        {/* --- PRODUCT GRID - CONTAINER CARD STYLE --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productsData.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col items-center bg-gray-50 border-2 border-[#0257A8]/10 p-5 rounded-tl-none rounded-tr-[40px] rounded-bl-[40px] rounded-br-[40px] transition-all duration-300 hover:border-[#0257A8] hover:shadow-xl cursor-pointer"
              onClick={() => navigate(`/product/${product.slug}`)}
            >
              {/* Asymmetrical line accent */}
              <div className="absolute -top-0.5 left-0 w-12 h-0.75 bg-[#E15F2B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 left-0 w-0.75 h-12 bg-[#E15F2B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Image Container */}
              <div className="w-full aspect-4/3 bg-gray-200 overflow-hidden rounded-tl-none rounded-tr-4xl rounded-bl-4xl rounded-br-4xl relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Floating Action Brand Icon Tag inside Image */}
                <div className="absolute bottom-4 right-4 bg-[#0257A8] text-white p-2.5 rounded-full shadow-md group-hover:bg-[#E15F2B] transition-colors duration-300">
                  {product.icon}
                </div>
              </div>

              {/* Card Label Component - Below the Image */}
              <div className="w-full text-center pt-5 pb-2">
                <h3 className="text-lg font-black tracking-wider text-[#0257A8] group-hover:text-[#E15F2B] transition-colors duration-200">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2 px-2">
                  {product.description}
                </p>
                {/* Subtle design block under text */}
                <div className="w-6 h-0.75 bg-[#0257A8] mx-auto mt-3 rounded-full transition-all duration-300 group-hover:w-16 group-hover:bg-[#E15F2B]" />
                
                {/* Find out more button */}
                <button className="mt-4 inline-flex items-center gap-2 text-[#0257A8] font-semibold text-sm hover:text-[#E15F2B] transition-colors duration-200 group/btn">
                  Find out more
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- "WHY US" SECTION - AUTO SLIDING MARQUEE STYLE --- */}
        <section className="mt-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-4 py-1.5 bg-[#E15F2B] text-white text-xs font-bold tracking-widest uppercase rounded-full mb-4">
                Why Our Products
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0257A8]">
                Why Choose{" "}
                <span className="text-[#E15f2B]">AMAAR MECHTECH</span> Trailers
              </h2>
            </div>
          </div>

          {/* Marquee/Carousel Container */}
          <div className="relative w-full overflow-hidden">
            {/* Gradient Fade Effects on Edges */}
            <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            {/* Sliding Track */}
            <div
              className="flex gap-6 animate-marquee hover:pause py-6"
              style={{
                width: "max-content",
                animationDuration: "30s",
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
              }}
            >
              {/* First Set - Duplicated for seamless loop */}
              {[...valueProps, ...valueProps].map((prop, idx) => {
                const IconComponent = prop.icon;
                return (
                  <div
                    key={idx}
                    className="w-[280px] md:w-[300px] flex-shrink-0 bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0257A8] to-[#0257A8]/80 text-white flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0257A8] transition-colors duration-200">
                      {prop.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                      {prop.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trust Badges & CTA below the marquee */}
          <div className="max-w-7xl mx-auto px-4 md:px-12 mt-12">
            <div className="bg-gray-50 rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100">
              {/* CTA Footer */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E15F2B] rounded-full flex items-center justify-center shadow-lg">
                    <Headphones className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-bold text-lg">
                      Ready to optimize your fleet?
                    </p>
                    <p className="text-gray-600 text-sm">
                      Get in touch with our experts today.
                    </p>
                  </div>
                </div>
                <button className="px-8 py-3.5 bg-[#0257A8] text-white hover:bg-[#E15F2B] font-bold text-sm uppercase tracking-wider rounded-full shadow-lg transition-all duration-300 hover:shadow-xl whitespace-nowrap">
                  Connect with an Expert
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductShowcase;