import React from "react";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";

export default function Certificates() {
    // Part 1: 6 certificates (Only image and name)
    const certificatesGroup1 = [
        {
            authority: "ISO 9001 : 2015",
            imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBwMkOqKo8btROlH07fkNMtXCrs4OjHYcskQ&s"
        },
        {
            authority: "AS9100D",
            imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBwMkOqKo8btROlH07fkNMtXCrs4OjHYcskQ&s"
        },
        {
            authority: "ISO 14001 : 2015",
            imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBwMkOqKo8btROlH07fkNMtXCrs4OjHYcskQ&s"
        },
        {
            authority: "ISO 45001 : 2018",
            imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBwMkOqKo8btROlH07fkNMtXCrs4OjHYcskQ&s"
        },
        {
            authority: "IATF 16949",
            imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBwMkOqKo8btROlH07fkNMtXCrs4OjHYcskQ&s"
        },
        {
            authority: "CE Marking",
            imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBwMkOqKo8btROlH07fkNMtXCrs4OjHYcskQ&s"
        }
    ];

    // Part 2: 1 major certificate (Only image and name at the bottom)
    const certificateGroup2 = {
        authority: "National Facility Accreditation",
        imagePlaceholder: "https://5.imimg.com/data5/SELLER/Default/2023/4/297604147/FV/GU/FI/112898816/icat-certification-service.png"
    };

    return (
        <div className="w-full min-h-screen bg-slate-100 pt-0 pb-20 px-4 md:px-12 font-sans">
            <PageHeaderBreadcrumb pageTitle="CERTIFICATES" />

            {/* PART 1 TITLE */}
            <div className="max-w-7xl mx-auto mt-12 mb-6">
                <h2 className="text-2xl md:text-3xl font-black text-[#0257A8]  tracking-tight">
                    International Organization for Standardization <span className="text-[#E15f2B]">( ISO ) Certificates</span>
                </h2>
             
            </div>

            {/* PART 1: 6 Items Layout (3 Columns per Row) */}
            <div className="max-w-7xl mx-auto mb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {certificatesGroup1.map((cert, idx) => (
                        <div
                            key={idx}
                            className="group bg-white border border-slate-200 rounded-3xl p-6 relative flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            {/* Brand Accent Top Bar */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-[#0257A8] group-hover:bg-[#E15f2B] transition-colors" />

                            {/* Certificate Image Top */}
                            <div className="w-full h-64 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                                <img
                                    src={cert.imagePlaceholder}
                                    alt={cert.authority}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Certificate Name Bottom */}
                            <div className="mt-6 pt-4 border-t border-slate-100">
                                <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-[#0257A8] transition-colors">
                                    {cert.authority}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* PART 2 TITLE */}
            <div className="max-w-7xl mx-auto mb-6">
                <h2 className="text-2xl md:text-3xl font-black text-[#0257A8]  tracking-tight">
                  International Centre for Automotive Technology <span className="text-[#E15f2B]">( ICAT ) Certificates</span> 
                </h2>
               
            </div>

            {/* PART 2: Single Large Item Layout */}
            <div className="max-w-7xl mx-auto">
                <div className="group bg-white border border-slate-200 rounded-3xl p-6 relative overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">

                    {/* Brand Accent Top Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#0257A8] group-hover:bg-[#E15f2B] transition-colors" />

                    {/* Large Certificate Image Top */}
                    <div className="w-full h-80 md:h-125 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                        <img
                            src={certificateGroup2.imagePlaceholder}
                            alt={certificateGroup2.authority}
                            className="w-full h-full object-contain  group-hover:scale-[1.01] transition-transform duration-500"
                        />
                    </div>

                    {/* Certificate Name Bottom (Matches font size and styling exactly with Part 1) */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-[#0257A8] transition-colors">
                            {certificateGroup2.authority}
                        </h3>
                    </div>
                </div>
            </div>
        </div>
    );
}