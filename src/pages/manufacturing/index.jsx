import React, { useState, useEffect, useRef } from "react";
import {
  FiLayers,
  FiSettings,
  FiScissors,
  FiCheckCircle,
  FiTruck,
  FiUsers,
  FiBox,
  FiAward,
  FiShield,
  FiAlertTriangle,
  FiEye,
  FiClock,
  FiFileText,
  FiArrowRight,
} from "react-icons/fi";
import { Hammer, Droplet, Cpu, Construction } from "lucide-react";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";

/* ─────────────────────────────────────────────────────────────
   Scroll-triggered fade-up hook
──────────────────────────────────────────────────────────────*/
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(24px)",
        transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms,
                     transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Verified, accessible Unsplash images
──────────────────────────────────────────────────────────────*/
const IMG = {
  // Section 1 hero
  factoryFloor: "/assets/images/factory-image-13.jpg",

  // Departments
  engineering:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600",
  fabrication:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600",
  welding:
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600",
  paint:
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=600",
  qualityCtrl:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600",
  dispatch:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",

  // Machinery
  cnc: "https://cdn.shopify.com/s/files/1/0217/1112/6600/files/banner-guide-to-operating-cnc-machine-safely.jpg?v=1672920900",
  plasma:
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400",
  hydraulic:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400",
  weldStation:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400",
  paintBooth:
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=400",
  testing:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400",
  materialHandling:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400",
  inspection:
    "https://www.keyence.com/Images/a-complete-guide-to-part-inspection-in-manufacturing_thumbnail_01_2155131.jpg",

  // Safety side panel
  safety:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",

  // Slider
  slide1:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=900",
  slide2:
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=900",
  slide3:
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=900",
  slide4:
    "https://insphereltd.com/app/uploads/2022/06/AssemblyOpeartions2-1-e1655116047834.png",
  slide5:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=900",
  slide6:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=900",
};

/* ─────────────────────────────────────────────────────────────
   Main component
──────────────────────────────────────────────────────────────*/
export default function Manufacturing() {
  const [slide, setSlide] = useState(0);
  const [slideVisible, setSlideVisible] = useState(true);

  const [counts, setCounts] = useState({
    productionArea: 0,
    workforce: 0,
    projects: 0,
    quality: 0,
  });
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);
  const statsRef = useRef(null);

  const slides = [
    { name: "Fabrication", img: IMG.slide1 },
    { name: "Welding", img: IMG.slide2 },
    { name: "Painting", img: IMG.slide3 },
    { name: "Assembly", img: IMG.slide4 },
    { name: "Dispatch", img: IMG.slide5 },
    { name: "Infrastructure", img: IMG.slide6 },
  ];

  /* Smooth slide transition: fade out → change → fade in */
  const goToSlide = (idx) => {
    if (idx === slide) return;
    setSlideVisible(false);
    setTimeout(() => {
      setSlide(idx);
      setSlideVisible(true);
    }, 350);
  };

  useEffect(() => {
    const t = setInterval(() => {
      setSlideVisible(false);
      setTimeout(() => {
        setSlide((s) => {
          const n = (s + 1) % slides.length;
          return n;
        });
        setSlideVisible(true);
      }, 350);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const stats = [
    {
      value: 50000,
      label: "Sq. Ft. Production Area",
      icon: FiLayers,
      suffix: "K+",
      key: "productionArea",
      displayValue: "50K+",
    },
    {
      value: 100,
      label: "Skilled Workforce",
      icon: FiUsers,
      suffix: "+",
      key: "workforce",
      displayValue: "100+",
    },
    {
      value: 500,
      label: "Projects Delivered",
      icon: FiBox,
      suffix: "+",
      key: "projects",
      displayValue: "500+",
    },
    {
      value: 100,
      label: "Quality Inspection",
      icon: FiCheckCircle,
      suffix: "%",
      key: "quality",
      displayValue: "100%",
    },
  ];

  const workflowSteps = [
    {
      id: "01",
      title: "Design & Engineering",
      desc: "Requirement analysis, CAD design, engineering calculations and technical planning.",
      icon: FiSettings,
    },
    {
      id: "02",
      title: "Material Planning",
      desc: "Raw material planning, vendor management and procurement approval process.",
      icon: FiFileText,
    },
    {
      id: "03",
      title: "CNC Cutting & Processing",
      desc: "Precision cutting, shaping, drilling and component preparation.",
      icon: FiScissors,
    },
    {
      id: "04",
      title: "Fabrication",
      desc: "Structure assembly, frame fabrication and component integration.",
      icon: Hammer,
    },
    {
      id: "05",
      title: "Welding Process",
      desc: "Professional welding procedures ensuring structural strength and durability.",
      icon: Construction,
    },
    {
      id: "06",
      title: "Surface Treatment",
      desc: "Surface preparation, primer application and industrial-grade finishing.",
      icon: Droplet,
    },
    {
      id: "07",
      title: "Quality Inspection",
      desc: "Dimension checking, weld inspection, quality verification and testing.",
      icon: FiCheckCircle,
    },
    {
      id: "08",
      title: "Dispatch & Delivery",
      desc: "Final approval, documentation, dispatch planning and customer delivery.",
      icon: FiTruck,
    },
  ];

  const departments = [
    {
      title: "Engineering Department",
      desc: "Technical planning and design.",
      img: IMG.engineering,
      icon: FiSettings,
    },
    {
      title: "Fabrication Department",
      desc: "Structural manufacturing.",
      img: IMG.fabrication,
      icon: Hammer,
    },
    {
      title: "Welding Department",
      desc: "Assembly and joining operations.",
      img: IMG.welding,
      icon: Construction,
    },
    {
      title: "Paint Department",
      desc: "Protective coating and finishing.",
      img: IMG.paint,
      icon: Droplet,
    },
    {
      title: "Quality Control Dept.",
      desc: "Inspection and compliance.",
      img: IMG.qualityCtrl,
      icon: FiAward,
    },
    {
      title: "Dispatch Department",
      desc: "Logistics and delivery management.",
      img: IMG.dispatch,
      icon: FiTruck,
    },
  ];

  const machinery = [
    { name: "CNC Machines", img: IMG.cnc },
    { name: "Plasma Cutting", img: IMG.plasma },
    { name: "Hydraulic Press", img: IMG.hydraulic },
    { name: "Welding Stations", img: IMG.weldStation },
    { name: "Paint Booth", img: IMG.paintBooth },
    { name: "Testing Equipment", img: IMG.testing },
    { name: "Material Handling", img: IMG.materialHandling },
    { name: "Inspection Tools", img: IMG.inspection },
  ];

  const qualitySteps = [
    { label: "Incoming Material Inspection", icon: FiLayers },
    { label: "Process Inspection", icon: FiEye },
    { label: "Fabrication Inspection", icon: Hammer },
    { label: "Welding Inspection", icon: Construction },
    { label: "Paint Inspection", icon: Droplet },
    { label: "Final Inspection", icon: FiCheckCircle },
    { label: "Dispatch Approval", icon: FiTruck },
  ];

  const safetyRules = [
    { title: "Worker Safety", icon: FiUsers },
    { title: "PPE Compliance", icon: FiShield },
    { title: "Fire Safety", icon: FiAlertTriangle },
    { title: "Machine Safety", icon: FiSettings },
    { title: "Process Standards", icon: Cpu },
    { title: "Workplace Monitoring", icon: FiClock },
  ];

  const ctaCards = [
    {
      id: 0,
      icon: FiFileText,
      tag: "Quick Turnaround",
      title: "Request an Instant Quote",
      desc: "Submit project specs and blueprint sheets to receive rapid commercial cost summaries.",
      cta: "Get Quote",
    },
    {
      id: 1,
      icon: FiUsers,
      tag: "Expert Guidance",
      title: "Consult With Engineers",
      desc: "Connect live with industrial technicians to evaluate design workflows and material choices.",
      cta: "Book Call",
    },
    {
      id: 2,
      icon: FiLayers,
      tag: "On-Site Visit",
      title: "Schedule a Plant Tour",
      desc: "Book a visitation window at our production yard to analyse heavy machinery cells first-hand.",
      cta: "Schedule Now",
    },
  ];

  const animateStatsCounters = () => {
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        productionArea: Math.floor(50000 * easeOut),
        workforce: Math.floor(100 * easeOut),
        projects: Math.floor(500 * easeOut),
        quality: Math.floor(100 * easeOut),
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCounts({
          productionArea: 50000,
          workforce: 100,
          projects: 500,
          quality: 100,
        });
      }
    };

    animate();
  };

  useEffect(() => {
    // Reset animation state on page load/refresh
    setHasAnimatedStats(false);
    setCounts({
      productionArea: 0,
      workforce: 0,
      projects: 0,
      quality: 0,
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedStats) {
          setHasAnimatedStats(true);
          animateStatsCounters();
        }
      },
      {
        threshold: 0.3,
        rootMargin: "0px",
      },
    );

    const section = statsRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] text-slate-800 antialiased selection:bg-[#E15F2B] selection:text-white">
      {/* ── GLOBAL STYLES ─────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }

        body, .mfg-root { font-family: 'Inter', system-ui, sans-serif; }

        /* Smooth underline grow for hero title */
        @keyframes lineGrow {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        .hero-underline::after {
          content: '';
          display: block;
          height: 4px;
          width: 100%;
          background: #E15F2B;
          border-radius: 2px;
          transform-origin: left center;
          animation: lineGrow 0.7s 0.5s cubic-bezier(0.22,1,0.36,1) both;
        }

        /* Slide fade */
        @keyframes slideFadeIn {
          from { opacity: 0; transform: scale(1.03); }
          to   { opacity: 1; transform: scale(1); }
        }

        /* ── Stat card ─────────────────────────── */
        .stat-card { cursor: default; }
        .stat-card .stat-icon {
          width: 38px; height: 38px;
          border-radius: 12px;
          background: #F1F5F9;
          border: 1px solid #E2E8F0;
          display: flex; align-items: center; justify-content: center;
          color: #0257A8;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
        }
        .stat-card:hover .stat-icon {
          background: #0257A8;
          border-color: #0257A8;
          color: #fff;
        }
        .stat-card .stat-value {
          font-size: 26px; font-weight: 900; letter-spacing: -0.03em;
          color: #0257A8;
          transition: color 0.25s ease;
        }
        .stat-card:hover .stat-value { color: #E15F2B; }

        /* ── Process step card ─────────────────── */
        .proc-card {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 24px;
          padding: 24px;
          cursor: default;
          transition: box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1);
          display: flex; flex-direction: column; justify-content: space-between;
          position: relative;
        }
        .proc-card:hover {
          box-shadow: 0 12px 32px rgba(2,87,168,0.10);
          border-color: #0257A8;
          transform: translateY(-4px);
        }
        .proc-card .proc-icon {
          width: 44px; height: 44px; border-radius: 16px;
          background: #0257A8; color: #fff;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1);
          box-shadow: 0 4px 12px rgba(2,87,168,0.18);
        }
        .proc-card:hover .proc-icon { transform: scale(1.1) rotate(3deg); }
        .proc-card .proc-title {
          font-size: 12px; font-weight: 800; text-transform: none;
          letter-spacing: 0.05em; color: #0257A8;
          transition: color 0.25s ease;
        }
        .proc-card:hover .proc-title { color: #E15F2B; }
        .proc-card .proc-bar-track {
          width: 100%; height: 2px; background: #E2E8F0;
          border-radius: 2px; overflow: hidden; margin-top: 18px;
        }
        .proc-card .proc-bar-fill {
          height: 100%; width: 0%; background: #E15F2B; border-radius: 2px;
          transition: width 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .proc-card:hover .proc-bar-fill { width: 100%; }

        /* ── Department card ────────────────────── */
        .dept-card {
          background: #fff;
          border: 1px solid #E2E8F0;
          border-radius: 28px;
          overflow: hidden;
          transition: box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1);
          cursor: default;
        }
        .dept-card:hover {
          box-shadow: 0 16px 40px rgba(2,87,168,0.11);
          border-color: #0257A8;
          transform: translateY(-5px);
        }
        .dept-card .dept-img {
          width: 100%; height: 220px; object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1);
          display: block;
        }
        .dept-card:hover .dept-img { transform: scale(1.05); }
        .dept-card .dept-badge {
          position: absolute; top: -28px; right: 24px;
          width: 54px; height: 54px; border-radius: 16px;
          background: #E15F2B; color: #fff;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.25s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1);
          box-shadow: 0 4px 14px rgba(225,95,43,0.28);
        }
        .dept-card:hover .dept-badge {
          background: #0257A8;
          transform: rotate(6deg) scale(1.06);
        }
        .dept-card .dept-title {
          font-size: 14px; font-weight: 800; text-transform: none;
          letter-spacing: 0.04em; color: #0257A8;
          transition: color 0.25s ease;
        }
        .dept-card:hover .dept-title { color: #E15F2B; }

        /* ── Machinery card ─────────────────────── */
        .mach-card {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 18px; overflow: hidden;
          transition: box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1);
          cursor: default;
        }
        .mach-card:hover {
          box-shadow: 0 10px 28px rgba(2,87,168,0.10);
          border-color: #0257A8;
          transform: translateY(-3px);
        }
        .mach-card .mach-img {
          width: 100%; height: 140px; object-fit: cover;
          filter: grayscale(80%) brightness(0.95);
          transition: filter 0.4s ease, transform 0.4s cubic-bezier(0.22,1,0.36,1);
          display: block;
        }
        .mach-card:hover .mach-img {
          filter: grayscale(0%) brightness(1);
          transform: scale(1.04);
        }
        .mach-card .mach-label {
          padding: 12px 14px;
          background: #fff;
          border-top: 1px solid #E2E8F0;
          font-size: 11px; font-weight: 800; text-transform: none;
          letter-spacing: 0.07em; color: #0257A8;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .mach-card:hover .mach-label {
          background: #0257A8; color: #fff;
        }

        /* ── Quality step ───────────────────────── */
        .ql-step {
          display: flex; align-items: center; gap: 12px;
          background: #F8FAFC; border: 1px solid #E2E8F0;
          border-radius: 14px; padding: 12px 16px;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
          cursor: default;
        }
        .ql-step:hover {
          border-color: #0257A8; background: #fff;
          box-shadow: 0 4px 14px rgba(2,87,168,0.08);
        }
        .ql-step .ql-num {
          width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
          background: #0257A8; color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800;
          box-shadow: 0 2px 8px rgba(2,87,168,0.18);
        }
        .ql-step .ql-text {
          font-size: 12px; font-weight: 700; text-transform: none;
          letter-spacing: 0.04em; color: #475569;
          transition: color 0.25s ease;
        }
        .ql-step:hover .ql-text { color: #0257A8; }

        /* ── Safety tile ────────────────────────── */
        .sf-tile {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 16px; background: #F8FAFC;
          border: 1px solid #E2E8F0; border-radius: 14px;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
          cursor: default;
        }
        .sf-tile:hover {
          border-color: #E15F2B;
          box-shadow: 0 4px 14px rgba(225,95,43,0.08);
        }
        .sf-tile .sf-icon {
          width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
          background: rgba(225,95,43,0.08); color: #E15F2B;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.25s ease, color 0.25s ease;
        }
        .sf-tile:hover .sf-icon { background: #E15F2B; color: #fff; }

        /* ── CTA card ───────────────────────────── */
        .cta-card {
          border-radius: 24px; padding: 28px;
          display: flex; flex-direction: column; gap: 20px;
          text-align: left; width: 100%;
          transition: transform 0.3s cubic-bezier(0.22,1,0.36,1),
                      box-shadow 0.3s ease,
                      background 0.3s ease,
                      border-color 0.3s ease;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.08);
          cursor: pointer;
        }
        .cta-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.18);
          background: #fff;
          border-color: #fff;
        }
        .cta-card.accent {
          background: #E15F2B;
          border-color: #E15F2B;
        }
        .cta-card.accent:hover { background: #fff; border-color: #fff; }

        .cta-card .cta-icon-wrap {
          width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          background: rgba(255,255,255,0.18);
          transition: background 0.25s ease, color 0.25s ease;
        }
        .cta-card:hover .cta-icon-wrap { background: #E15F2B; color: #fff; }

        .cta-card .cta-tag {
          font-size: 10px; font-weight: 700; text-transform: none;
          letter-spacing: 0.12em; padding: 4px 10px; border-radius: 100px;
          background: rgba(255,255,255,0.15); color: rgba(255,255,255,0.85);
          transition: background 0.25s ease, color 0.25s ease;
        }
        .cta-card:hover .cta-tag { background: rgba(225,95,43,0.1); color: #E15F2B; }

        .cta-card .cta-title {
          font-size: 15px; font-weight: 800; text-transform: none;
          letter-spacing: 0.04em; line-height: 1.3; color: #fff;
          transition: color 0.25s ease;
        }
        .cta-card:hover .cta-title { color: #0257A8; }

        .cta-card .cta-desc {
          font-size: 13px; line-height: 1.7; color: rgba(255,255,255,0.65);
          transition: color 0.25s ease;
        }
        .cta-card:hover .cta-desc { color: #64748B; }

        .cta-card .cta-label {
          font-size: 11px; font-weight: 800; text-transform: none;
          letter-spacing: 0.1em; color: #fff;
          transition: color 0.25s ease;
        }
        .cta-card:hover .cta-label { color: #E15F2B; }

        .cta-card .cta-arrow {
          width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.15); color: #fff;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .cta-card:hover .cta-arrow {
          background: #E15F2B; color: #fff; transform: translateX(3px);
        }

        /* slide dot */
        .slide-dot {
          height: 8px; border-radius: 4px;
          transition: width 0.3s ease, background 0.3s ease;
        }
      `}</style>

      <PageHeaderBreadcrumb pageTitle="MANUFACTURING" />

      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — HERO / CAPABILITIES
         ══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8">
        <div className="relative bg-white border border-slate-200 rounded-[40px] p-8 md:p-16 shadow-xl overflow-hidden">
          {/* Left accent bar */}
          <div
            className="absolute top-0 left-0 w-1 h-full"
            style={{ background: "#0257A8" }}
          />

          {/* Faint decorative monogram */}
          <div
            className="absolute -right-6 -top-8 select-none pointer-events-none text-slate-100 font-black"
            style={{
              fontSize: 200,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              fontWeight: 900,
            }}
          >
            MFG
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Image */}
            <Reveal className="lg:col-span-5">
              <div
                className="rounded-[24px] overflow-hidden shadow-md relative"
                style={{ height: 380 }}
              >
                <img
                  src={IMG.factoryFloor}
                  alt="AMAAR MECHTECH Factory Floor"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
                    display: "block",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.04)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(15,23,42,0.55) 0%, transparent 100%)",
                  }}
                >
                  <span
                    className="inline-flex items-center gap-2 text-white font-black uppercase text-[10px] tracking-widest px-4 py-2 rounded-lg"
                    style={{ background: "#E15F2B", letterSpacing: "0.14em" }}
                  >
                    <span className="w-2 h-2 rounded-full bg-white inline-block" />
                    Live Factory Floor
                  </span>
                  <span
                    className="text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg"
                    style={{
                      background: "rgba(2,87,168,0.75)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    Est. Industrial Unit
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Text + stats */}
            <Reveal className="lg:col-span-7 space-y-7" delay={80}>
              <div className="space-y-2">
                <p
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#E15F2B",
                  }}
                >
                  Plant Operational Capacity
                </p>
                <h2
                  style={{
                    fontSize: "clamp(28px,4vw,48px)",
                    fontWeight: 900,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.1,
                    color: "#0257A8",
                  }}
                >
                  Manufacturing
                  <br />
                  <span className="text-[#E15f2B]">Capabilities</span>
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="flex-1"
                  style={{ height: 1, background: "#E2E8F0" }}
                />
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#94A3B8",
                  }}
                >
                  AMAAR MECHTECH
                </span>
                <div
                  className="flex-1"
                  style={{ height: 1, background: "#E2E8F0" }}
                />
              </div>

              <p
                style={{
                  fontSize: 15,
                  color: "#64748B",
                  lineHeight: 1.75,
                  fontWeight: 450,
                  maxWidth: 500,
                }}
              >
                Advanced engineering expertise, modern machinery and
                process-driven manufacturing systems delivering high-quality
                industrial solutions with precision and reliability.
              </p>

              {/* Stats */}
              <div
                ref={statsRef}
                className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6"
                style={{ borderTop: "1px solid #F1F5F9" }}
              >
                {stats.map((s, i) => {
                  const Icon = s.icon;
                  const countValue = counts[s.key];

                  let displayNumber = countValue;
                  let displaySuffix = "";

                  if (s.key === "productionArea") {
                    displayNumber = Math.floor(countValue / 1000);
                    displaySuffix = "K+";
                  } else if (s.key === "workforce" || s.key === "projects") {
                    displayNumber = countValue;
                    displaySuffix = "+";
                  } else if (s.key === "quality") {
                    displayNumber = countValue;
                    displaySuffix = "%";
                  }

                  return (
                    <div key={i} className="stat-card space-y-2">
                      <div className="stat-icon">
                        <Icon size={16} />
                      </div>
                      <div className="stat-value">
                        {displayNumber}
                        {displaySuffix}
                      </div>
                      <div
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "#94A3B8",
                          lineHeight: 1.4,
                        }}
                      >
                        {s.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — MANUFACTURING PROCESS
         ══════════════════════════════════════════════════════════ */}
      <section
        className="bg-white py-20"
        style={{
          borderTop: "1px solid #E2E8F0",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal className="text-center space-y-3 mb-16">
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#E15F2B",
              }}
            >
              Execution Strategy
            </p>
            <h2
              style={{
                fontSize: "clamp(24px,3.5vw,42px)",
                fontWeight: 900,
                letterSpacing: "-0.025em",
                color: "#0257A8",
              }}
            >
              Our Manufacturing <span className="text-[#E15f2B]">Process</span> 
            </h2>
           
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflowSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={idx} delay={idx * 55}>
                  <div className="proc-card h-full">
                    <div>
                      <div className="flex justify-between items-center mb-5">
                        <div className="proc-icon">
                          <Icon size={20} />
                        </div>
                        <span
                          style={{
                            fontSize: 32,
                            fontWeight: 900,
                            fontVariantNumeric: "tabular-nums",
                            color: "#F1F5F9",
                            lineHeight: 1,
                          }}
                        >
                          {step.id}
                        </span>
                      </div>
                      <h3 className="proc-title mb-2">{step.title}</h3>
                      <p
                        style={{
                          fontSize: 13,
                          color: "#64748B",
                          lineHeight: 1.7,
                        }}
                      >
                        {step.desc}
                      </p>
                    </div>
                    <div className="proc-bar-track">
                      <div className="proc-bar-fill" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3 — SPECIALIZED DEPARTMENTS
         ══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8">
        <Reveal className="text-center space-y-3 mb-16">
          <p
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#E15F2B",
            }}
          >
            In-House Ecosystem
          </p>
          <h2
            style={{
              fontSize: "clamp(24px,3.5vw,42px)",
              fontWeight: 900,
              letterSpacing: "-0.025em",
              color: "#0257A8",
            }}
          >
            Specialized <span className="text-[#E15f2B]">Departments</span> 
          </h2>
          
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {departments.map((dept, idx) => {
            const Icon = dept.icon;
            return (
              <Reveal key={idx} delay={idx * 70}>
                <div className="dept-card flex flex-col h-full">
                  <div style={{ overflow: "hidden" }}>
                    <img src={dept.img} alt={dept.title} className="dept-img" />
                  </div>
                  <div className="p-7 relative flex flex-col flex-grow justify-between">
                    <div className="dept-badge">
                      <Icon size={22} />
                    </div>
                    <div className="space-y-1.5 pt-2">
                      <h3 className="dept-title">{dept.title}</h3>
                      <p
                        style={{
                          fontSize: 13,
                          color: "#64748B",
                          lineHeight: 1.65,
                        }}
                      >
                        {dept.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — MACHINERY INFRASTRUCTURE
         ══════════════════════════════════════════════════════════ */}
      <section
        className="bg-white py-20"
        style={{
          borderTop: "1px solid #E2E8F0",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal className="text-center space-y-3 mb-16">
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#E15F2B",
              }}
            >
              Production Hardware
            </p>
            <h2
              style={{
                fontSize: "clamp(24px,3.5vw,42px)",
                fontWeight: 900,
                letterSpacing: "-0.025em",
                color: "#0257A8",
              }}
            >
              Machinery <span className="text-[#E15f2B]">Infrastructure</span> 
            </h2>
           
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {machinery.map((m, idx) => (
              <Reveal key={idx} delay={idx * 45}>
                <div className="mach-card">
                  <div style={{ overflow: "hidden" }}>
                    <img src={m.img} alt={m.name} className="mach-img" />
                  </div>
                  <div className="mach-label">{m.name}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — QUALITY & SAFETY
         ══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Quality */}
          <Reveal
            className="lg:col-span-7 bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm"
            style={{ gap: 0 }}
          >
            <div className="space-y-1 mb-7">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "none",
                  padding: "4px 10px",
                  borderRadius: 100,
                  background: "rgba(225,95,43,0.08)",
                  color: "#E15F2B",
                }}
              >
                Zero Defect Target
              </span>
              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  textTransform: "none",
                  color: "#0257A8",
                  letterSpacing: "-0.02em",
                  marginTop: 6,
                }}
              >
                Quality Assurance <span className="text-[#E15f2B]">Process</span> 
              </h3>
            </div>

            <div className="flex flex-col gap-2.5">
              {qualitySteps.map((qs, idx) => {
                const Icon = qs.icon;
                return (
                  <div key={idx} className="ql-step">
                    <div className="ql-num">{idx + 1}</div>
                    <Icon
                      size={15}
                      style={{ color: "#E15F2B", flexShrink: 0 }}
                    />
                    <span className="ql-text">{qs.label}</span>
                  </div>
                );
              })}
            </div>

            <div
              className="mt-6 rounded-2xl p-4 text-center text-white uppercase font-black text-xs  tracking-widest"
              style={{ background: "#0257A8", letterSpacing: "0.1em" }}
            >
              100% Quality &amp; Compliance Commitment
            </div>
          </Reveal>

          {/* Safety */}
          <Reveal
            className="lg:col-span-5 bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm flex flex-col justify-between"
            delay={120}
          >
            <div>
              <div className="space-y-1 mb-6">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "none",
                    padding: "4px 10px",
                    borderRadius: 100,
                    background: "rgba(225,95,43,0.08)",
                    color: "#E15F2B",
                  }}
                >
                  Regulatory Protocols
                </span>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    textTransform: "none",
                    color: "#0257A8",
                    letterSpacing: "-0.02em",
                    marginTop: 6,
                  }}
                >
                  Safety &amp; <span className="text-[#E15f2B]">Compliance</span> 
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {safetyRules.map((rule, idx) => {
                  const Icon = rule.icon;
                  return (
                    <div key={idx} className="sf-tile">
                      <div className="sf-icon">
                        <Icon size={16} />
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          textTransform: "none",
                          letterSpacing: "0.04em",
                          color: "#475569",
                          lineHeight: 1.35,
                        }}
                      >
                        {rule.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="rounded-2xl overflow-hidden relative mt-6"
              style={{ height: 200 }}
            >
              <img
                src={IMG.safety}
                alt="Safety Compliance"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                className="absolute inset-0 flex items-center px-8"
                style={{ background: "rgba(2,87,168,0.82)" }}
              >
                <p
                  style={{
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    lineHeight: 1.55,
                    maxWidth: 200,
                  }}
                >
                  Strict Adherence to National &amp; International Safety
                  Standards
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6 — EXCELLENCE IN ACTION (SLIDER)
         ══════════════════════════════════════════════════════════ */}
      <section
        className="bg-white py-20"
        style={{
          borderTop: "1px solid #E2E8F0",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <Reveal className="text-center space-y-3 mb-12">
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "none",
                color: "#E15F2B",
              }}
            >
              Facility Operations
            </p>
            <h2
              style={{
                fontSize: "clamp(24px,3.5vw,42px)",
                fontWeight: 900,
                letterSpacing: "-0.025em",
                color: "#0257A8",
              }}
            >
              Excellence in <span className="text-[#E15f2B]">Action</span> 
            </h2>
           
          </Reveal>

          <Reveal delay={80}>
            <div
              className="relative max-w-5xl mx-auto bg-[#F8FAFC] border border-slate-200 rounded-[36px] overflow-hidden"
              style={{ boxShadow: "0 8px 32px rgba(2,87,168,0.08)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                {/* Image panel */}
                <div
                  className="md:col-span-7 relative overflow-hidden"
                  style={{ height: 400, background: "#E2E8F0" }}
                >
                  <img
                    src={slides[slide].img}
                    alt={slides[slide].name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      opacity: slideVisible ? 1 : 0,
                      transform: slideVisible ? "scale(1)" : "scale(1.04)",
                      transition: "opacity 0.4s ease, transform 0.4s ease",
                    }}
                  />
                </div>
                {/* Info panel */}
                <div className="md:col-span-5 p-10 space-y-4">
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "none",
                      padding: "4px 10px",
                      borderRadius: 100,
                      background: "rgba(225,95,43,0.08)",
                      color: "#E15F2B",
                    }}
                  >
                    Operational Showcase
                  </span>
                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 900,
                      textTransform: "none",
                      color: "#0257A8",
                      letterSpacing: "-0.02em",
                      opacity: slideVisible ? 1 : 0,
                      transform: slideVisible
                        ? "translateY(0)"
                        : "translateY(8px)",
                      transition:
                        "opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s",
                    }}
                  >
                    {slides[slide].name} Operations
                  </h3>
                  <p
                    style={{ fontSize: 14, color: "#64748B", lineHeight: 1.75 }}
                  >
                    Real-time engineering output verified at our production
                    yards to fulfil rigorous heavy infrastructure compliance
                    checklists.
                  </p>
                </div>
              </div>

              {/* Dots */}
              <div
                className="absolute flex gap-2"
                style={{ bottom: 20, right: 24 }}
              >
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToSlide(i)}
                    className="slide-dot"
                    style={{
                      width: i === slide ? 28 : 8,
                      background:
                        i === slide ? "#E15F2B" : "rgba(2,87,168,0.22)",
                    }}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7 — CTA (3 cards, 1 row)
         ══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8">
        <div
          className="rounded-[44px] p-8 md:p-14 relative overflow-hidden"
          style={{
            background: "#0257A8",
            boxShadow: "0 24px 60px rgba(2,87,168,0.22)",
          }}
        >
          {/* Decorative circles — no gradients, just borders */}
          <div
            className="absolute top-8 right-8 w-24 h-24 rounded-full"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          />
          <div
            className="absolute top-12 right-12 w-12 h-12 rounded-full"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          />
          <div
            className="absolute bottom-8 left-8 w-16 h-16 rounded-full"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          />

          {/* Header */}
          <Reveal className="max-w-xl mb-12">
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "none",
                color: "#E15F2B",
                marginBottom: 10,
              }}
            >
              Get in Touch
            </p>
            <h2
              style={{
                fontSize: "clamp(26px,3.5vw,40px)",
                fontWeight: 900,
                textTransform: "none",
                letterSpacing: "-0.025em",
                color: "#fff",
                lineHeight: 1.15,
              }}
            >
              Looking for Reliable Manufacturing?
            </h2>
            <p
              style={{
                fontSize: 14,
                color: "rgba(255,255,255,0.55)",
                marginTop: 12,
                lineHeight: 1.75,
              }}
            >
              Partner with AMAAR MECHTECH for high-quality engineering,
              fabrication and manufacturing services.
            </p>
          </Reveal>

          {/* 3 CTA Cards in one row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
            {ctaCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.id} delay={idx * 90}>
                  <button className={`cta-card ${idx === 0 ? "accent" : ""}`}>
                    {/* Top: icon + tag */}
                    <div className="flex items-start justify-between">
                      <div className="cta-icon-wrap">
                        <Icon size={20} />
                      </div>
                      <span className="cta-tag">{card.tag}</span>
                    </div>

                    {/* Body */}
                    <div className="flex-grow space-y-2">
                      <h3 className="cta-title">{card.title}</h3>
                      <p className="cta-desc">{card.desc}</p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <span className="cta-label">{card.cta}</span>
                      <div className="cta-arrow">
                        <FiArrowRight size={16} />
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
