import React from "react";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { brandsData } from "../data/brands";
import { Card } from "../components/ui/Card";

const Brands = () => {
  const breadcrumbs = [{ name: "Brands" }];

  return (
    <>
      <SEO
        title="Brands We Service"
        description="Learn about the appliance manufacturers and spare parts brands that D Cool Service Center works with in Karaikudi."
        canonical="/brands"
        breadcrumbs={breadcrumbs}
      />
      <PageBanner
        title="Appliance Brands Supported"
        subtitle="Genuine Spare Parts"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-extrabold text-primary mb-4">
              Compatible Parts & Certified Services
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              We service, install, and troubleshoot appliances from leading brands in India. Our technicians use factory-recommended protocols and 100% genuine replacement filters, PCBs, and compressors to preserve your product warranty.
            </p>
          </div>

          {/* Brand Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brandsData.map((brand) => (
              <Card key={brand.id} className="flex flex-col items-center justify-center text-center p-6 border border-slate-100">
                <span className="font-extrabold text-xl text-primary tracking-tight mb-1">
                  {brand.name}
                </span>
                <span className="inline-block px-2.5 py-0.5 bg-primary/5 text-primary text-[10px] uppercase font-bold tracking-wider rounded-full">
                  {brand.category}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Specifications */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-extrabold text-primary mb-4">
              Why Genuine OEM Parts Matter?
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-4">
              Using generic or duplicate replacement parts can compromise the efficiency of your cooling units, result in motherboard short circuits, and permanently void manufacturer product warranties.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              At D Cool, we source spares directly from brand authorized distributors in Karaikudi. Whether it's a Daikin compressor, an LG washing machine drum spring, or a Samsung fridge relay, we ensure you receive high-quality original components.
            </p>
          </div>
          <div className="bg-primary text-white rounded-2xl p-8 shadow-md">
            <h4 className="text-lg font-bold text-accent mb-4">Our Service Guarantee</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span>✓</span>
                <span>30-Day Doorstep Service Warranty</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✓</span>
                <span>Manufacturer-backed Spare Parts Warranties</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✓</span>
                <span>Original R32 / R410a Refrigerants Only</span>
              </li>
              <li className="flex items-start gap-2">
                <span>✓</span>
                <span>No hidden pricing schemas</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Brands;
