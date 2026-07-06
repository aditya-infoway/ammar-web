import React, { useState, useEffect, useRef } from 'react';
import { Download, PhoneCall, Award, Users, Factory, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import img1 from "/assets/images/coursel1.png";
import img2 from "/assets/images/coursel2.png";
import img3 from "/assets/images/coursel3.png";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
const [isPaused, setIsPaused] = useState(false);
const intervalRef = useRef(null);
const slideTimeoutRef = useRef(null);

  


  // Stat counter states
  const [counts, setCounts] = useState({
    years: 0,
    containers: 0,
    team: 0,
    fabrication: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsSectionRef = useRef(null);

  // Slide data with images and content
  const slides = [
    {
      image: img1,
      badge: "Trusted Industry Partner",
      titleStart: "Built for Commercial Transport",
      titleAccent: "",
      titleEnd: "",
      description: "AMAAR MECHTECH delivers reliable auto body solutions for fleets, logistics operators, and industrial businesses across India."
    },
    {
      image: img2,
      badge: "Precision Fabrication",
      titleStart: "Heavy Duty Trailers & Bulkers",
      titleAccent: "",
      titleEnd: "",
      description: "From cutting and welding to finishing — every trailer and body is manufactured in-house with quality-controlled processes."
    },
    {
      image: img3,
      badge: "Factory-Built Strength",
      titleStart: "Premium Auto Body Manufacturing",
      titleAccent: "",
      titleEnd: "",
      description: "Trailers, tippers, tip trailers, containers, bulkers, and semi low bed trailers built for demanding commercial transport operations."
    }
  ];

  const stats = [
    { 
      icon: <Award className="w-5 h-5 md:w-6 md:h-6" />, 
      number: 15, 
      label: "Years Experience",
      suffix: "+",
      key: "years"
    },
    { 
      icon: <Factory className="w-5 h-5 md:w-6 md:h-6" />, 
      number: 5000, 
      label: "Containers Built",
      suffix: "+",
      key: "containers"
    },
    { 
      icon: <Users className="w-5 h-5 md:w-6 md:h-6" />, 
      number: 50, 
      label: "Factory Team",
      suffix: "+",
      key: "team"
    },
    { 
      icon: <Shield className="w-5 h-5 md:w-6 md:h-6" />, 
      number: 100, 
      label: "In-House Fabrication",
      suffix: "%",
      key: "fabrication"
    },
  ];


useEffect(() => {
  // Clear any existing interval
  if (intervalRef.current) {
    clearInterval(intervalRef.current);
  }

  // Start new interval only if not paused
  if (!isPaused) {
    intervalRef.current = setInterval(() => {
      goToNextSlide();
    }, 3000);
  }

  // Cleanup on unmount
  return () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };
}, [isPaused]); 

  // REPLACE the goToNextSlide function with this
const goToNextSlide = () => {
  setCurrentSlide((prev) => (prev + 1) % slides.length);
};

// REPLACE the goToPrevSlide function with this
const goToPrevSlide = () => {
  setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
};

// REPLACE the goToSlide function with this
const goToSlide = (index) => {
  if (index !== currentSlide) {
    setCurrentSlide(index);
  }
};

  // Animated counter effect - FIXED
  useEffect(() => {
    // Reset animation state on page load/refresh
    setHasAnimated(false);
    setCounts({
      years: 0,
      containers: 0,
      team: 0,
      fabrication: 0
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { 
        threshold: 0.3,
        rootMargin: '0px'
      }
    );

    const section = statsSectionRef.current;
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []); // Empty dependency array - only runs on mount

  const animateCounters = () => {
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        years: Math.floor(15 * easeOut),
        containers: Math.floor(5000 * easeOut),
        team: Math.floor(50 * easeOut),
        fabrication: Math.floor(100 * easeOut)
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCounts({
          years: 15,
          containers: 5000,
          team: 50,
          fabrication: 100
        });
      }
    };

    animate();
  };

  // Manual slide controls with pause
const handlePrevClick = () => {
  setIsPaused(true);
  goToPrevSlide();
  // Resume auto-slide after 3 seconds
  if (slideTimeoutRef.current) clearTimeout(slideTimeoutRef.current);
  slideTimeoutRef.current = setTimeout(() => setIsPaused(false), 3000);
};

const handleNextClick = () => {
  setIsPaused(true);
  goToNextSlide();
  if (slideTimeoutRef.current) clearTimeout(slideTimeoutRef.current);
  slideTimeoutRef.current = setTimeout(() => setIsPaused(false), 3000);
};

const handleDotClick = (index) => {
  setIsPaused(true);
  goToSlide(index);
  if (slideTimeoutRef.current) clearTimeout(slideTimeoutRef.current);
  slideTimeoutRef.current = setTimeout(() => setIsPaused(false), 3000);
};

  return (
    <section 
      className="relative w-full min-h-[65vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden mt-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}
      </div>

      {/* Lighter gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent z-1" />

      {/* Slide Indicators - Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 h-2 bg-[#E15F2B] rounded-full'
                : 'w-2 h-2 bg-white/50 rounded-full hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={handlePrevClick}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full text-white transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      <button
        onClick={handleNextClick}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 md:p-3 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full text-white transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Hero Content Wrapper */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 py-8 md:py-12 flex flex-col justify-between min-h-full">
        
        <div className="grid lg:grid-cols-12 gap-8 items-center pt-4">
          
          {/* Left Column Area */}
          <div className="lg:col-span-7 space-y-4 text-left flex flex-col justify-center">
            
            {/* Dynamic Badge Tag */}
            <div className="inline-flex ml-8 items-center gap-2 px-3 py-1 bg-[#E15F2B] rounded-full self-start">
              <span className="text-white text-[10px] font-black tracking-widest uppercase">
                {slides[currentSlide].badge}
              </span>
            </div>

            {/* Heading Text Layout */}
            <div className="ml-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                {slides[currentSlide].titleStart} <br />
                <span className="text-[#E15F2B]">{slides[currentSlide].titleAccent}</span> {slides[currentSlide].titleEnd}
              </h1>
            </div>

            {/* Paragraph Body Layout */}
            <p className="text-gray-200 ml-8 font-medium text-sm md:text-base max-w-xl leading-relaxed">
              {slides[currentSlide].description}
            </p>

            {/* Action Group */}
            <div className="flex flex-wrap gap-3 pt-2 ml-8">
              <a
                href="#contact"
                className="bg-[#E15F2B] text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest 
                  hover:bg-[#0257A8] transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Contact Us
              </a>
              <a
                href="#"
                className="border border-white/60 text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest 
                  hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                Brochure
              </a>
            </div>
          </div>

        </div>

        {/* Lower Row Banner Section with Animated Counters */}
        <div 
          ref={statsSectionRef} 
          id="stats-section" 
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10 pt-6 border-t border-white/10"
        >
          {stats.map((stat, index) => {
            const countValue = counts[stat.key];
            return (
              <div
                key={index}
                className="flex items-center gap-3 p-2.5 bg-white/[0.03] border border-white/10 rounded-xl transition-all duration-200 hover:bg-white/10 hover:border-white/20"
              >
                <div className="text-[#E15F2B] shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-black text-white tracking-tight leading-none">
                    {countValue}{stat.suffix}
                  </div>
                  <div className="text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-gray-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HeroSection;