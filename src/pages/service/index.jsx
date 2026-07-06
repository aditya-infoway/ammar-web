import React from "react";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";

export default function Service() {
    const serviceOfferings = [
        {
            title: "On-Site Asset Calibration",
            scope: "Preventative Maintenance",
            action: "Deploy technician",
            details: "Scheduled runtime check-ups and precision sensor calibration to minimize unscheduled assembly-line shutdowns."
        },
        {
            title: "24/7 Breakdown Engineering",
            scope: "Emergency Support",
            action: "Immediate Dispatch",
            details: "Rapid deployment engineering field teams equipped to manage structural tool component restoration instantly."
        },
        {
            title: "Retrofitting & Upgrades",
            scope: "System Enhancement",
            action: "Performance Audits",
            details: "Modifying legacy machinery frames with updated programmable modules and high-efficiency mechanical drives."
        }
    ];

    return (
        <div className="w-full min-h-screen bg-slate-50 pt-24 pb-16 px-4 md:px-12 font-sans">
            <PageHeaderBreadcrumb pageTitle="SERVICE" />

            <div className="max-w-7xl mx-auto mb-16 text-center md:text-left">
                <span className="text-[#0257A8] text-xs font-black uppercase tracking-widest bg-[#0257A8]/10 px-3 py-1.5 rounded-full">
                    Lifecycle Support
                </span>
                <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight mt-4 mb-6">
                    Technical <span className="text-[#E15f2B]">Field Operations</span>
                </h1>
                <p className="text-slate-600 max-w-2xl text-base md:text-lg">
                    We don't just ship hardware. Our engineering staff provides end-to-end support to ensure peak uptime and continuous machinery operation.
                </p>
            </div>

            <div className="max-w-7xl mx-auto space-y-6">
                {serviceOfferings.map((service, index) => (
                    <div
                        key={index}
                        className="group bg-white border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:border-[#0257A8] hover:shadow-lg"
                    >
                        <div className="max-w-2xl">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                {service.scope}
                            </span>
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-wide group-hover:text-[#E15f2B] transition-colors duration-200">
                                {service.title}
                            </h3>
                            <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                                {service.details}
                            </p>
                        </div>

                        <div className="flex-shrink-0">
                            <span className="inline-flex text-xs font-black uppercase tracking-widest border border-slate-300 px-4 py-2.5 rounded-full bg-slate-50 group-hover:bg-[#0257A8] group-hover:text-white group-hover:border-[#0257A8] transition-all duration-300">
                                {service.action}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}