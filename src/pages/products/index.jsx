import React from "react";
import PageHeaderBreadcrumb from "../../components/Breadcrumb";
import ProductShowcase from "./product";

export default function Products() {


  return (
    <div className="w-full min-h-screen bg-slate-50 pt-0 pb-16 px-4 md:px-12 font-sans selection:bg-[#E15f2B] selection:text-white">
      {/* Page Hero Header Section */}
      <PageHeaderBreadcrumb pageTitle="PRODUCTS" />

      <div className="max-w-7xl mx-auto mb-16 text-center md:text-left">
        <span className="text-[#E15f2B] text-xs font-black uppercase tracking-widest bg-[#E15f2B]/10 px-3 py-1.5 rounded-full">
          Product Portfolio
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-[#0257A8]  tracking-tight mt-4 mb-6">
          Engineered <span className="text-[#E15f2B]">Hardware Systems</span>
        </h1>
        <p className="text-slate-600 max-w-2xl text-base md:text-lg leading-relaxed">
          Explore our range of mechanical components designed to withstand harsh industrial operational parameters with absolute zero-rate failures.
        </p>
      </div>

      <ProductShowcase />


    </div>
  );
}