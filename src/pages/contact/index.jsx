import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaRegClock,
  FaRegCheckCircle,
  FaRegPaperPlane,
  FaBuilding,
  FaUser,
  FaCommentDots,
} from "react-icons/fa";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      title: "Call Us",
      value: "+91 90990 19483",
      href: "tel:+919099019483",
      icon: FaPhoneAlt,
    },
    {
      title: "Email Us",
      value: "info@amaarmechtech.com",
      href: "mailto:info@amaarmechtech.com",
      icon: FaEnvelope,
    },
    {
      title: "WhatsApp",
      value: "+91 90990 19483",
      href: "https://wa.me/919099019483",
      icon: FaWhatsapp,
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#0257A8] focus:ring-4 focus:ring-[#0257A8]/10";

  const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

  const iconWrap =
    "h-12 w-12 rounded-xl bg-[#0257A8]/10 flex items-center justify-center text-[#0257A8] text-lg shrink-0";

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageHeaderBreadcrumb pageTitle="CONTACT US" /> {/* HERO */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <h1 className="text-4xl md:text-5xl font-black text-[#0257A8] leading-tight max-w-4xl">
            Get In Touch With{" "}
            <span className="text-[#E15f2B]">AMAAR MECHTECH</span>
          </h1>

          <p className="mt-4 max-w-3xl text-slate-600 text-lg leading-relaxed">
            Looking for Trailers, Tippers, Containers, Bulkers, Semi Low Bed
            Trailers or customized transport solutions? Contact our team for
            quotations, technical specifications and project discussions.
          </p>
        </div>
      </section>
      {/* CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-5">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex gap-4 items-center"
                >
                  <div className={iconWrap}>
                    <Icon />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest font-bold text-[#E15F2B]">
                      {item.title}
                    </p>
                    <p className="font-semibold text-slate-700 mt-1 wrap-break-word">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}

            {/* ADDRESS */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className={iconWrap}>
                  <FaMapMarkerAlt />
                </div>
                <h3 className="font-black text-[#0257A8] text-lg">
                  Factory Address
                </h3>
              </div>

              <p className="text-slate-600 leading-relaxed pl-1">
                Chotila–Morbi Highway,
                <br />
                Survey No. 164 P2, 165/1 P1, 165/1 P2, 165/1 P3, 165/1 P6
                <br />
                Village Jalida, NH 27,
                <br />
                Taluka Wankaner,
                <br />
                District Morbi,
                <br />
                Gujarat – 363621, India
              </p>
            </div>

            {/* BUSINESS HOURS */}
            <div className="bg-[#0257A8] rounded-2xl p-6 text-white shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-white text-lg shrink-0">
                  <FaRegClock />
                </div>
                <h3 className="font-black text-xl">Business Hours</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <span>Monday - Saturday</span>
                  <span className="font-bold text-[#E15F2B]">
                    9:00 AM - 7:00 PM
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span>Sunday</span>
                  <span className="font-bold text-[#E15F2B]">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="mx-auto h-20 w-20 rounded-full bg-[#0257A8]/10 flex items-center justify-center text-4xl text-[#0257A8] mb-5">
                    <FaRegCheckCircle />
                  </div>

                  <h2 className="text-3xl font-black text-[#0257A8]">
                    Thank You!
                  </h2>

                  <p className="mt-3 text-slate-600 max-w-md mx-auto">
                    Your enquiry has been received. Our team will contact you
                    shortly.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 px-6 py-3 rounded-xl bg-[#0257A8] text-white font-bold hover:bg-[#E15F2B] transition-all"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-start gap-4 mb-8">
                    <div className="h-14 w-14 rounded-2xl bg-[#0257A8]/10 flex items-center justify-center text-[#0257A8] text-2xl shrink-0">
                      <FaRegPaperPlane />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-[#0257A8] mb-2">
                        Request a Quote
                      </h2>
                      <p className="text-slate-500">
                        Tell us about your trailer, container, tipper or custom
                        vehicle body requirement.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className={labelClass}>Full Name</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <FaUser />
                          </span>
                          <input
                            required
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className={`${inputClass} pl-11`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>Company Name</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <FaBuilding />
                          </span>
                          <input
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Company Name"
                            className={`${inputClass} pl-11`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className={labelClass}>Email Address</label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Email Address"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Phone Number</label>
                        <input
                          required
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Phone Number"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>Subject</label>
                      <input
                        required
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Message</label>
                      <div className="relative">
                        <span className="absolute left-4 top-4 text-slate-400">
                          <FaCommentDots />
                        </span>
                        <textarea
                          required
                          rows={6}
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Describe your requirement..."
                          className={`${inputClass} pl-11 resize-none`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#0257A8] hover:bg-[#E15F2B] text-white py-4 rounded-xl font-bold transition-all duration-300 shadow-sm hover:shadow-lg"
                    >
                      Send Enquiry
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* MAP */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h2 className="text-2xl font-black text-[#0257A8]">
              Visit Our{" "}
              <span className="text-[#E15f2B]">Manufacturing Facility</span>
            </h2>
            <p className="text-slate-500 mt-2">
              Located on NH-27 near Wankaner, Gujarat.
            </p>
          </div>

          <iframe
            title="AMAAR MECHTECH"
            src="https://maps.google.com/maps?q=wankaner&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[450px]"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
