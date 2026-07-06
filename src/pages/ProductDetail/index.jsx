import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productsData } from "./productsData";
import { FaArrowLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const product = productsData.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="w-full min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-semibold text-[#0257A8]">
          Product Configuration Not Found
        </h2>
        <button
          onClick={() => navigate("/products")}
          className="px-6 py-2.5 cursor-pointer bg-[#E15F2B] text-white font-medium text-sm rounded-full"
        >
          Return to Products
        </button>
      </div>
    );
  }

  const featureRows =
    product.keyFeatures?.map((feature) => ({
      title: feature,
      desc: "This feature is part of the configured product design and supports reliable heavy-duty performance.",
    })) || [];

  const specRows = [
    { label: "Capacity", value: product.detailedSpecs.capacity },
    { label: "Chassis", value: product.detailedSpecs.chassis },
    { label: "Hydraulic System", value: product.detailedSpecs.hydraulicSystem },
    { label: "Floor Plates", value: product.detailedSpecs.floorPlates },
    { label: "Braking", value: product.detailedSpecs.braking },
  ];

  const browseProducts = productsData
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="w-full bg-[#f8fafc] text-[#111] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0257A8] hover:text-[#E15F2B] transition-colors"
          >
            <FaArrowLeft /> Back
          </button>

          <div className="flex items-center gap-2 text-xs text-[#64748b]">
            <span>Product</span>
            <FaChevronRight className="text-[10px]" />
            <span className="font-semibold text-[#111] uppercase">
              {product.title}
            </span>
          </div>
        </div>

        <section className="mb-10">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-black text-[#0257A8]  tracking-tight leading-none">
              {product.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-7 text-[#64748b] max-w-4xl">
              {product.description}
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="w-full overflow-hidden rounded-none bg-white border border-slate-200">
            <div className="relative w-full aspect-[16/9] sm:aspect-2/1 bg-[#f1f5f9]">
              <img
                src={`/assets/images/detail-1.png`}
                alt={product.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </section>

        <section className="mb-14">
          <h1 className="text-3xl pb-10 md:text-4xl  font-black text-[#0257A8] uppercase tracking-tight leading-none">
            Key <span className="text-[#E15f2B]">Features</span>{" "}
          </h1>
          <div className="border-t border-[#cbd5e1]">
            {featureRows.map((item) => (
              <div
                key={item.title}
                className="group grid grid-cols-1 md:grid-cols-[480px_1fr] gap-6 py-10 border-b border-[#cbd5e1] hover:bg-orange-400 transition-all duration-300 px-4"
              >
                <h3 className="text-base sm:text-3xl font-bold text-[#000] group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-7 text-[#64748b] group-hover:text-white transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-3xl pb-10 md:text-4xl  font-black text-[#0257A8] uppercase tracking-tight leading-none">
            Technical <span className="text-[#E15f2B]">Specification</span>{" "}
          </h2>
          <p className="text-xs sm:text-sm leading-6 text-[#64748b] max-w-5xl mb-5">
            {product.title} is engineered with strong structural components and
            reliable transport-focused specifications for heavy-duty operations.
          </p>

          <div className="w-full bg-white border border-slate-200 p-3 sm:p-4">
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              <img
                src={`/assets/images/detail-2.png`}
                alt={`${product.title} technical blueprint`}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] border-b border-slate-200">
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-[#0257A8] bg-slate-50">
                Capacity
              </div>
              <div className="px-5 py-4 text-sm text-[#334155]">
                {product.detailedSpecs.capacity}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] border-b border-slate-200">
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-[#0257A8] bg-slate-50">
                Chassis
              </div>
              <div className="px-5 py-4 text-sm text-[#334155]">
                {product.detailedSpecs.chassis}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] border-b border-slate-200">
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-[#0257A8] bg-slate-50">
                Hydraulic System
              </div>
              <div className="px-5 py-4 text-sm text-[#334155]">
                {product.detailedSpecs.hydraulicSystem}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] border-b border-slate-200">
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-[#0257A8] bg-slate-50">
                Floor Plates
              </div>
              <div className="px-5 py-4 text-sm text-[#334155]">
                {product.detailedSpecs.floorPlates}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
              <div className="px-5 py-4 text-xs font-black uppercase tracking-wider text-[#0257A8] bg-slate-50">
                Braking
              </div>
              <div className="px-5 py-4 text-sm text-[#334155]">
                {product.detailedSpecs.braking}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-10">
          <h2 className="text-3xl pb-10 md:text-4xl  font-black text-[#0257A8] uppercase tracking-tight leading-none mb-0">
            Browse More <span className="text-[#E15f2B]">Products</span>{" "}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {browseProducts.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.slug}`)}
                className="group cursor-pointer rounded-[18px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow border border-[#e6e6e6]"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                <div className="p-4 bg-white">
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#0257A8] bg-slate-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#475569] line-clamp-2">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <button className="inline-flex items-center gap-2 rounded-full bg-[#0257A8] px-4 py-2 text-xs font-medium text-white hover:bg-[#E15F2B] transition-colors">
                      View Details
                    </button>
                    <span className="text-xs font-medium text-[#111]">
                      Pricing Starts at ₹{" "}
                      {item.id === "01"
                        ? "8 L"
                        : item.id === "02"
                          ? "5 L"
                          : "13 L"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
