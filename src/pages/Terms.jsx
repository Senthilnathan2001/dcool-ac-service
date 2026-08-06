import React from "react";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { companyDetails } from "../data/company";

const Terms = () => {
  const breadcrumbs = [{ name: "Terms of Service" }];

  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of service and repair agreements for home appliance repairs under D Cool Service Center."
        canonical="/terms"
        breadcrumbs={breadcrumbs}
      />
      <PageBanner
        title="Terms of Service"
        subtitle="Customer Agreement"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 bg-white select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-neutral-dark space-y-6">
          <p className="text-xs text-neutral-gray italic">Last Updated: August 2, 2026</p>
          
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            Welcome to <strong>{companyDetails.name}</strong>. By booking a service or purchasing components from our company, you agree to comply with and be bound by the following terms and conditions of service.
          </p>

          <h2 className="text-xl font-bold text-primary mt-6">1. Diagnostics & Service Fee</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            A baseline diagnostic visitation charge is applicable for our technician to visit your site, inspect the appliance, and identify the issue. If you choose to approve the repair quote, the visitation charge will be adjusted or waived from your final invoice.
          </p>

          <h2 className="text-xl font-bold text-primary mt-6">2. Repair Approvals & Spare Parts</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            Our technicians will explain the diagnostic findings and provide a cost breakdown (spares + labor) before starting. We use genuine components, which are subject to respective manufacturer warranty terms. Replaced old components are discarded unless you request to keep them.
          </p>

          <h2 className="text-xl font-bold text-primary mt-6">3. 30-Day Service Warranty</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            We provide a 30-day service warranty for the specific repair work completed by our technician. If the exact same issue returns within 30 days, we will inspect and repair the unit free of labor cost. The warranty is void if the appliance is tampered with by external mechanics or subject to severe electrical fluctuations.
          </p>

          <h2 className="text-xl font-bold text-primary mt-6">4. Customer Responsibilities</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            Customers must provide safe access to the appliance for our mechanics. For AC installations or repairs requiring ladder work, proper site safety cooperation is requested. Payment must be cleared immediately after work completion via Cash, UPI, or Bank Transfer.
          </p>
        </div>
      </section>
    </>
  );
};

export default Terms;
