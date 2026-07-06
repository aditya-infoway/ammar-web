import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaRegEnvelope, FaMapMarkerAlt, FaLongArrowAltRight, FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Manufacturing", href: "/manufacturing" },
    // { label: "Services", href: "/service" },
    { label: "Certificates", href: "/certificates" },
    { label: "Career", href: "/career" },
    { label: "Contact Us", href: "/contact" }
  ];

  const containerSpecs = [
    { label: "Tipper Solutions", href: "/product/tipper-solutions" },
    { label: "Tip Trailer", href: "/product/tip-trailer" },
    { label: "Flat Bed Trailer", href: "/product/flat-bed-trailer" },
    { label: "Hydraulic Axle Trailer", href: "/product/hydraulic-axle-trailer" },
    { label: "Skeletal Trailer", href: "/product/skeletal-trailer" },
    { label: "Side Wall Trailer", href: "/product/side-wall-trailer" },
    { label: "Bulker Solutions", href: "/product/bulker-solutions" }
  ];

  return (
    <footer className="w-full bg-[#0257A8] text-white pt-16 pb-8 px-6 md:px-16 border-t-4 border-[#E15F2B] relative overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* 🛠️ Changed grid-cols-1 to grid-cols-2 for mobile row-splitting */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 pb-12 border-b border-white/10">

          {/* 🛠️ Added col-span-2 so the company description takes full width on mobile, but scales normally on lg screens */}
          <div className="col-span-2 lg:col-span-1 space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-black uppercase tracking-tight text-white">
                AMAAR <span className="text-[#E15F2B]">MECHTECH</span>
              </span>
              <span className="text-[10px] font-bold tracking-widest text-[#E15F2B] uppercase">
                Heavy Manufacturing & Logistics
              </span>
            </div>
            <p className="text-white/80 font-medium text-sm leading-relaxed">
              Auto body manufactures such as Trailer, Tipppers, TipTrailer, Containers, Bulkers, Semi Low bed Trailers Etc...
            </p>

            <div className="flex gap-3 pt-2">
              {[
                {
                  icon: <FaInstagram className="w-4 h-4" />,
                  href: "https://www.instagram.com/reel/DM2rpfZobS7/",
                },
                {
                  icon: <FaFacebookF className="w-4 h-4" />,
                  href: "https://www.facebook.com/tatamotorsperfectauto/videos/amaar-mechtech-pvt-ltdnow-were-taking-the-next-step-with-our-new-venture-amaar-d/1434394344372490/",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-[#E15F2B] hover:border-[#E15F2B] transition-all duration-300 shadow-sm flex items-center justify-center"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 🛠️ Stays 1 column wide, automatically sitting side-by-side with 'Our Containers' on mobile */}
          <div className="space-y-5">
            <h4 className="text-xs font-black tracking-widest text-white uppercase border-l-2 border-[#E15F2B] pl-3">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-white text-sm font-semibold flex items-center gap-1 group transition-colors duration-200"
                  >
                    <FaLongArrowAltRight className="w-3.5 h-3.5 text-[#E15F2B] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 🛠️ Stays 1 column wide, automatically sitting side-by-side with 'Quick Links' on mobile */}
          <div className="space-y-5">
            <h4 className="text-xs font-black tracking-widest text-white uppercase border-l-2 border-[#E15F2B] pl-3">
              Our Containers
            </h4>
            <ul className="space-y-3">
              {containerSpecs.map((spec, index) => (
                <li key={index}>
                  <Link
                    to={spec.href}
                    className="text-white/70 hover:text-white text-sm font-semibold flex items-center gap-1 group transition-colors duration-200"
                  >
                    <FaLongArrowAltRight className="w-3.5 h-3.5 text-[#E15F2B] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{spec.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 🛠️ Added col-span-2 so address block spans fully across mobile screens below your links */}
          <div className="col-span-2 lg:col-span-1 space-y-5">
            <h4 className="text-xs font-black tracking-widest text-white uppercase border-l-2 border-[#E15F2B] pl-3">
              Contact Us
            </h4>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-4 h-4 text-[#E15F2B] mt-0.5 shrink-0" />
                <span className="text-white/80 font-medium text-sm leading-relaxed">
                  Chotila Morbi, Survey No. 164 P2, 165/1 P1, 165/1 P2,
                  165/1 P3, 165/1 P6, Village - Jalida,
                  Taluka Wankaner, NH 27, Dist. Morbi,
                  Gujarat - 363621
                </span>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="w-4 h-4 text-[#E15F2B] shrink-0" />
                <a
                  href="tel:+919099019483"
                  className="text-white/80 hover:text-white font-medium text-sm transition-colors"
                >
                  +91 90990 19483
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaRegEnvelope className="w-4 h-4 text-[#E15F2B] shrink-0" />
                <a
                  href="mailto:info@amaarmechtech.com"
                  className="text-white/80 hover:text-white font-medium text-sm transition-colors break-all"
                >
                  info@amaarmechtech.com
                </a>
              </li>
            </ul>
          </div>

        </div>

      </div>

      <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-white/50 uppercase tracking-widest">
        <div>
          © {new Date().getFullYear()} AMAAR MECHTECH PVT.LTD. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6">
          <Link to="#" className="hover:text-white transition-colors">Terms of Matrix</Link>
          <Link to="#" className="hover:text-white transition-colors">Security Protocol</Link>
        </div>
      </div>

    </footer>
  );
};

export default Footer;