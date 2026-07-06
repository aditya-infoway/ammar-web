import React, { useState, useEffect, useRef } from "react";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";
import {
  FiTrendingUp,
  FiCpu,
  FiUsers,
  FiAward,
  FiHeart,
  FiBookOpen,
  FiActivity,
  FiBriefcase,
  FiMapPin,
  FiClock,
  FiUploadCloud,
  FiChevronRight,
  FiArrowRight,
  FiMail,
  FiPhone,
  FiUser,
  FiFileText,
} from "react-icons/fi";
import {
  MdCheckCircle,
  MdAssignment,
  MdForum,
  MdPsychology,
  MdMailOutline,
  MdRocketLaunch,
} from "react-icons/md";

export default function Careers() {
  // --- FORM STATES ---
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    location: "",
    coverLetter: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add this custom hook
  const useCountUp = (endValue, duration = 2000, startOnView = true) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
      if (!startOnView) {
        setIsVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry.isIntersecting && !hasAnimated.current) {
            setIsVisible(true);
            hasAnimated.current = true;
          }
        },
        { threshold: 0.3 },
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, [startOnView]);

    useEffect(() => {
      if (!isVisible) return;

      const startTime = Date.now();
      const startValue = 0;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(
          startValue + (endValue - startValue) * eased,
        );

        setCount(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(endValue);
        }
      };

      animate();
    }, [isVisible, endValue, duration]);

    return { count, ref };
  };

  // --- COMPREHENSIVE DATA STRUCTURES MAPPED FROM "image_014c96.jpg" ---
  const whyJoinBoxes = [
    {
      title: "Career Growth",
      desc: "Structured learning paths and multi-directional advancement opportunities across complex heavy industries.",
      icon: FiTrendingUp,
    },
    {
      title: "Innovation Culture",
      desc: "Work on cutting-edge manufacturing setups and complex engineering projects with world-class machinery.",
      icon: FiCpu,
    },
    {
      title: "Team Environment",
      desc: "A collaborative, highly supportive, and completely inclusive workplace culture rooted in safety.",
      icon: FiUsers,
    },
    {
      title: "Job Stability",
      desc: "Long-term professional career opportunities inside a rapidly growing, highly resilient global organization.",
      icon: FiAward,
    },
  ];

  const coreCounters = [
    { value: 150, label: "Total Employees", suffix: "+" },
    { value: 25, label: "Specialized Departments", suffix: "+" },
    { value: 500, label: "Projects Completed", suffix: "+" },
    { value: 10, label: "Years of Excellence", suffix: "+" },
  ];

  const benefits = [
    {
      title: "Health Benefits",
      desc: "Comprehensive health insurance policy suites for you and your dependent family members.",
      icon: FiHeart,
    },
    {
      title: "Career Development",
      desc: "Continuous structured learning, corporate mentorship, and vertical organizational growth tracks.",
      icon: FiBookOpen,
    },
    {
      title: "Training Programs",
      desc: "In-depth technical advancements, automated safety drills, and personal soft skills training modules.",
      icon: FiCpu,
    },
    {
      title: "Performance Incentives",
      desc: "Lucrative performance-tied bonuses rewarding individual precision, milestones, and achievements.",
      icon: FiAward,
    },
    {
      title: "Employee Engagement",
      desc: "Routine recreational events, institutional celebrations, and cross-departmental team building activities.",
      icon: FiActivity,
    },
    {
      title: "Paid Leave Benefits",
      desc: "Well-structured annual leave structures designed for deep rest and continuous work-life balance.",
      icon: FiBriefcase,
    },
  ];

  const openPositions = [
    {
      title: "Production Engineer",
      loc: "Wankaner, Gujarat",
      exp: "2 - 5 Years",
      dept: "Production Department",
    },
    {
      title: "Quality Engineer",
      loc: "Wankaner, Gujarat",
      exp: "1 - 3 Years",
      dept: "Quality Department",
    },
    {
      title: "Mechanical Design Engineer",
      loc: "Wankaner, Gujarat",
      exp: "3 - 5 Years",
      dept: "Engineering Department",
    },
  ];

  const recruitmentSteps = [
    { num: "1", title: "Application Submission", icon: MdAssignment },
    { num: "2", title: "Resume Screening", icon: MdPsychology },
    { num: "3", title: "Technical Interview", icon: FiCpu },
    { num: "4", title: "HR Discussion", MdForum, icon: MdForum },
    { num: "5", title: "Offer Letter", icon: MdMailOutline },
    { num: "6", title: "Joining & Onboarding", icon: MdRocketLaunch },
  ];

  const testimonials = [
    {
      quote:
        "AMAAR MECHTECH has provided excellent opportunities for professional growth and skill development through cutting-edge live structural projects.",
      author: "Rahul Patel",
      role: "Production Engineer",
      avatar:
        "https://lirp.cdn-website.com/6f140169/dms3rep/multi/opt/Parikshit+Gokhale-640w.jpg",
    },
    {
      quote:
        "The highly supportive leadership team and challenging project configurations make this an absolutely great place to design, work, and scale up.",
      author: "Anjali Mehta",
      role: "Design Engineer",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG7lR6pNUJ6Zd2mWQsCva9ecIUmz-IK4qxNA&s",
    },
    {
      quote:
        "A perfect, balanced blend of modern technology, industrial teamwork, and workflow innovation. I am incredibly proud to be a part of AMAAR MECHTECH.",
      author: "Vikram Singh",
      role: "Quality Engineer",
      avatar:
        "https://web.s-cdn.boostkit.dev/website-files/59f863dd94938b13609f0b09/693815bf301621cc951bcf6d-693815bf7a35b327848f2d8d.jpeg",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-[#E15F2B] selection:text-white">
      <PageHeaderBreadcrumb pageTitle="CAREERS" />

      {/* =========================================================================
          SECTION 1: HERO - 4 BOXES LEFT (2x2) & EMPLOYEE IMAGE RIGHT
          (Flipped to White Background with Premium Drop Shadows & Borders)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[#E15F2B] text-xs font-black  tracking-widest bg-[#E15F2B]/10 px-4 py-1.5 rounded-full">
            Grow • Innovate • Succeed
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-[#0257A8]  tracking-tight">
            Why Join <span className="text-[#E15f2B]">Amaar Mechtehc?</span>
          </h1>
          <p className="text-slate-600 font-medium text-base md:text-lg leading-relaxed">
            We believe our people are our greatest strength. We provide a
            professional work environment where talent, disruptive innovation,
            and sheer dedication are recognized and highly rewarded.
          </p>
        </div>

        {/* Specialized Custom Layout: 4 Boxes Left (2x2) and 1 Large Column Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Block: 4 boxes arranged perfectly into 2 columns x 2 rows */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyJoinBoxes.map((box, idx) => {
              const Icon = box.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:border-[#0257A8] active:border-[#0257A8] transition-all duration-500 group flex flex-col justify-between cursor-pointer select-none"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0257A8]/5 text-[#E15F2B] flex items-center justify-center transition-all duration-300 group-hover:bg-[#E15F2B] group-hover:text-white group-active:bg-[#E15F2B] group-active:text-white shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black text-[#0257A8] tracking-tight group-hover:text-[#E15F2B] group-active:text-[#E15F2B] transition-colors duration-300">
                      {box.title}
                    </h3>
                    <p className="text-sm md:text-base text-slate-600 font-medium leading-relaxed">
                      {box.desc}
                    </p>
                  </div>

                  {/* 🛠️ Bottom Line Wrapper */}
                  <div className="w-full h-1 bg-slate-100 rounded-full mt-6 overflow-hidden">
                    {/* 🛠️ Fixed line: Uses group-active and md:group-hover rules */}
                    <div className="w-0 md:w-0 group-hover:w-full group-active:w-full h-full bg-[#0257A8] transition-all duration-500 ease-out" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Block: Heavy Industry Employee Team Mirror Showcase */}
          <div className="lg:col-span-5 rounded-4xl overflow-hidden shadow-xl border border-slate-200 group relative min-h-100">
            <img
              src="https://brilliantbrains.digital/wp-content/uploads/2025/02/BB-website-image.jpg"
              alt="Amaar Mechtech Professional Onsite Engineers"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0257A8]/90 via-[#0257A8]/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
              <span className="text-[#E15F2B] text-xs font-black  tracking-widest">
                Our Onsite Personnel
              </span>
              <h4 className="text-2xl font-black  tracking-tight">
                Shaping Infrastructure With Absolute Precision
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CORPORATE METRIC STATS COUNTERS BAR 
         ========================================================================= */}
      <section className="bg-[#F8FAFC] border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {coreCounters.map((counter, i) => {
            const { count, ref } = useCountUp(counter.value, 2000, true);
            return (
              <div
                key={i}
                ref={ref}
                className="text-center space-y-1 py-4 border-r last:border-r-0 border-slate-200/60"
              >
                <div className="text-3xl md:text-5xl font-black text-[#E15F2B] tracking-tight">
                  {count}
                  {counter.suffix}
                </div>
                <div className="text-xs md:text-sm font-black text-[#0257A8] tracking-widest">
                  {counter.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: LIFE AT AMAAR MECHTECH (GALLERY HORIZONTAL REEL)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2">
            <span className="text-[#E15F2B] text-xs font-black  tracking-widest block">
              Together We Achieve
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-[#0257A8]  tracking-tight">
              Life At <span className="text-[#E15f2B]">Amaar Mechtech</span>
            </h2>
            <p className="text-sm md:text-base text-slate-600 font-semibold max-w-xl">
              We foster a highly dynamic workplace culture that continuously
              encourages interactive learning, strong teamwork, technical
              innovation, and professional leadership development.
            </p>
          </div>
          <button className="bg-[#0257A8] text-white font-black text-xs tracking-widest px-6 py-4 rounded-xl shadow-md hover:bg-[#E15F2B] transition-colors duration-300 flex items-center gap-2 self-start md:self-auto group">
            Explore Our Culture{" "}
            <FiArrowRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Corporate Snapshots Carousel Grid mapped from layout specifications inside image_014c96.jpg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400",
            "https://www.syncontrol.com/wp-content/uploads/2021/05/Top-5-Quality-Control-Inspection-Tools-To-Save-Time-Money.jpg",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400",
          ].map((url, index) => (
            <div
              key={index}
              className="h-64 rounded-2xl overflow-hidden shadow-md group border border-slate-100 relative"
            >
              <img
                src={url}
                alt={`Life at Amaar Mechtech Operations ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: EMPLOYEE BENEFITS (WE TAKE CARE OF OUR TEAM GRID)
         ========================================================================= */}
      <section className="bg-[#F8FAFC] border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-[#E15F2B] text-xs font-black  tracking-widest">
              Employee Benefits
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0257A8]  tracking-tight">
              We Take Care Of <span className="text-[#E15f2B]">Our Team</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-slate-100 group-hover:bg-[#E15F2B] transition-colors" />
                  <div className="space-y-4 pl-2">
                    <div className="w-12 h-12 rounded-xl bg-[#E15F2B]/10 text-[#E15F2B] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#0257A8] group-hover:text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-black  text-[#0257A8] tracking-tight group-hover:text-[#E15F2B] transition-colors duration-200">
                      {benefit.title}
                    </h3>
                    <p className="text-base text-slate-600 font-medium leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CURRENT OPENINGS & JOB OPPORTUNITIES 
         ========================================================================= */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="space-y-1">
            <span className="text-[#E15F2B] text-xs font-black  tracking-widest">
              Current Openings
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-[#0257A8]  tracking-tight">
              Explore Job <span className="text-[#E15f2B]">Opportunities</span>
            </h2>
          </div>
          <span className="text-xs font-black text-[#0257A8]  tracking-wider bg-[#0257A8]/5 px-4 py-2 rounded-lg border border-slate-100">
            3 Positions Available
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Job Posting Cards Column */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {openPositions.map((job, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
              >
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-black  text-[#0257A8] tracking-tight group-hover:text-[#E15F2B] transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <FiMapPin className="text-[#E15F2B]" /> {job.loc}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock className="text-[#0257A8]" /> {job.exp}
                    </span>
                    <span className="bg-slate-100 px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-tight text-slate-600">
                      {job.dept}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() =>
                    document
                      .getElementById("apply-form")
                      .scrollIntoView({ behavior: "smooth" })
                  }
                  className="border-2 border-[#0257A8] text-[#0257A8] hover:bg-[#0257A8] hover:text-white px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 shrink-0 shadow-sm"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* Fallback Intent Box Right Side */}
          <div className="lg:col-span-4 bg-[#0257A8] rounded-4xl p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <h3 className="text-2xl font-black  tracking-tight">
                Can't Find A Suitable Role?
              </h3>
              <p className="text-white/80 text-base font-medium leading-relaxed">
                Submit your professional resume profile directly to our
                specialized industrial talent pipeline pool, and we will contact
                you immediately when a matching position opens.
              </p>
            </div>
            <button
              onClick={() =>
                document
                  .getElementById("apply-form")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="bg-[#E15F2B] text-white font-black text-xs uppercase tracking-widest w-full py-4 rounded-xl shadow-md hover:bg-white hover:text-[#0257A8] transition-all duration-300 mt-8 relative z-10 flex items-center justify-center gap-2"
            >
              Submit Resume <FiUploadCloud className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: OUR RECRUITMENT PROCESS (PIPELINE STEP BAR)
         ========================================================================= */}
      <section className="bg-[#F8FAFC] border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-[#E15F2B] text-xs font-black  tracking-widest">
              Our Hiring Process
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0257A8]  tracking-tight">
              Our Recruitment <span className="text-[#E15f2B]">Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
            {recruitmentSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl p-5 text-center relative shadow-sm group hover:border-[#E15F2B] transition-all duration-300"
                >
                  {/* Process Connectors */}
                  {idx !== recruitmentSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/3 w-8 h-0.5 bg-slate-200 z-0" />
                  )}

                  <div className="w-12 h-12 rounded-full bg-[#0257A8] text-white flex items-center justify-center font-black mx-auto mb-4 relative z-10 shadow-md group-hover:bg-[#E15F2B] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-black text-[#E15F2B] tracking-tight font-mono mb-1">
                    STEP 0{step.num}
                  </div>
                  <h3 className="text-sm font-black  tracking-tight text-[#0257A8] leading-tight">
                    {step.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: WHAT OUR TEAM SAYS (TESTIMONIAL ROWS)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-8 space-y-12">
        <div className="text-center space-y-2 mb-12">
          <span className="text-[#E15F2B] text-xs font-black  tracking-widest">
            Team Voices
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-[#0257A8]  tracking-tight">
            What Our <span className="text-[#E15f2B]">Team Says</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 p-8 rounded-4xl shadow-md flex flex-col justify-between relative group hover:shadow-xl transition-shadow duration-300"
            >
              <span className="absolute top-6 right-8 text-6xl font-serif text-[#E15F2B]/10 group-hover:text-[#E15F2B]/20 transition-colors">
                “
              </span>
              <p className="text-base text-slate-600 font-medium italic leading-relaxed relative z-10 pt-2 mb-6">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#0257A8]"
                />
                <div>
                  <h4 className="font-black text-slate-800 text-base uppercase tracking-tight">
                    {t.author}
                  </h4>
                  <p className="text-xs font-bold text-[#E15F2B] uppercase tracking-wider">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: APPLICATION FORM & FACTORY BLOCK
         ========================================================================= */}
      <section
        id="apply-form"
        className="bg-[#F8FAFC] border-t border-slate-200 py-20"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Visual Banner Callout */}
          <div className="lg:col-span-4 bg-[#0257A8] rounded-[40px] p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-xl min-h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40 pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <span className="text-[#E15F2B] text-xs font-black  tracking-widest block">
                Apply Now
              </span>
              <h2 className="text-3xl font-black  tracking-tight leading-tight">
                Ready To Join Our Team?
              </h2>
              <p className="text-white/80 text-base font-medium leading-relaxed">
                Take the next definitive leap in your structural engineering
                career. Fill out the application form details and our HR
                division team will contact you.
              </p>
            </div>

            {/* Integrated Live Plant Blueprint Card Snapshot */}
            <div className="rounded-2xl overflow-hidden shadow-inner h-45 relative mt-8 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=400"
                alt="Amaar Mechtech Headquarters Factory Yard"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/40" />
            </div>
          </div>

          {/* Right Fully Interactive Input Execution Matrix */}
          <div className="lg:col-span-8 bg-white border border-slate-200 p-8 md:p-12 rounded-[40px] shadow-lg">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name input */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                      <FiUser />
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3.5 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Email Address input */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                      <FiMail />
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder="johndoe@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3.5 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Phone Number input */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                      <FiPhone />
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3.5 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm"
                    />
                  </div>
                </div>

                {/* Dropdown Choice input */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Position Applying For
                  </label>
                  <select
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm appearance-none"
                  >
                    <option value="">Select Targeted Open Position</option>
                    <option value="production">Production Engineer</option>
                    <option value="quality">Quality Engineer</option>
                    <option value="design">Mechanical Design Engineer</option>
                    <option value="general">
                      General Talent Pool Submission
                    </option>
                  </select>
                </div>

                {/* Experience Designation input */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Total Work Experience
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm appearance-none"
                  >
                    <option value="">Select Experience Bracket</option>
                    <option value="fresher">
                      Fresher / Graduate Engineer Trainee
                    </option>
                    <option value="1-3">1 - 3 Years</option>
                    <option value="3-5">3 - 5 Years</option>
                    <option value="5+">5+ Years Senior Track</option>
                  </select>
                </div>

                {/* Current Location input */}
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Current Location
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                      <FiMapPin />
                    </span>
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g., Ahmedabad, Gujarat"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3.5 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Document Drag Drop Block and Cover letter aligned row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-5 border-2 border-dashed border-slate-200 hover:border-[#E15F2B] bg-[#F8FAFC] rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group">
                  <FiUploadCloud className="w-10 h-10 text-slate-400 group-hover:text-[#E15F2B] mb-2 transition-colors" />
                  <span className="text-xs font-black uppercase tracking-tight text-[#0257A8]">
                    Upload Resume Document
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400 block mt-1">
                    Drag & Drop PDF/DOCX files
                  </span>
                </div>

                <div className="md:col-span-7 space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                    Cover Letter (Optional)
                  </label>
                  <textarea
                    name="coverLetter"
                    rows="4"
                    placeholder="Briefly state your technical background and industrial alignment details..."
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-xl font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0257A8] focus:bg-white transition-all text-sm resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#E15F2B] text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl shadow-md hover:bg-[#0257A8] transition-colors duration-300 flex items-center justify-center gap-2 group"
              >
                Submit Application Profile{" "}
                <FiChevronRight className="w-4 h-4 transform transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: BOTTOM STICKY CALL-TO-ACTION CLOSING BANNER
         ========================================================================= */}
      <section className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 bg-[#F8FAFC] border border-slate-200 p-8 md:p-12 rounded-4xl shadow-sm">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-2xl md:text-3xl font-black text-[#0257A8]  tracking-tight">
              Shape The Future With Amaar Mechtech
            </h3>
            <p className="text-sm md:text-base text-slate-600 font-semibold max-w-2xl">
              Join our growing engineering ecosystem and build a long-term,
              thoroughly rewarding professional career in high-precision
              structural fabrication, machining, and manufacturing innovation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full sm:w-auto">
            <button
              onClick={() =>
                document
                  .getElementById("apply-form")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="bg-[#E15F2B] text-white font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-md hover:bg-[#0257A8] transition-colors text-center w-full sm:w-auto"
            >
              Apply Today
            </button>
            <button className="bg-white border-2 border-slate-200 text-slate-700 font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-slate-50 transition-colors text-center w-full sm:w-auto">
              Contact HR Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
