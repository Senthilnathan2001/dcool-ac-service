import React from "react";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { companyDetails } from "../data/company";

const PrivacyPolicy = () => {
  const breadcrumbs = [{ name: "Privacy Policy" }];

  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy policy page outlining how customer coordinates and service data are collected and stored by D Cool Service Center."
        canonical="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />
      <PageBanner
        title="Privacy Policy"
        subtitle="Legal Compliance"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 bg-white select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-neutral-dark space-y-6">
          <p className="text-xs text-neutral-gray italic">Last Updated: August 2, 2026</p>
          
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            At <strong>{companyDetails.name}</strong>, accessible from {companyDetails.website}, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by {companyDetails.name} and how we use it.
          </p>

          <h2 className="text-xl font-bold text-primary mt-6">1. Information We Collect</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            We only collect personal information that you voluntarily submit to us via our doorstep booking forms, contact forms, or direct phone and email channels. This info includes:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-neutral-gray">
            <li>Your Name</li>
            <li>Your Phone Number</li>
            <li>Your Physical Address / Service Location (within Karaikudi)</li>
            <li>Details about the appliance breakdown or service requirements</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-6">2. How We Use Your Information</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            We use the collected information solely for operating and providing our repair services. Specifically:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-neutral-gray">
            <li>To assign a nearby technician to your location in Karaikudi</li>
            <li>To contact you via phone or WhatsApp to coordinate visit timings</li>
            <li>To issue service quotes and bills</li>
            <li>To resolve queries or coordinate warranty issues</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-6">3. Data Protection & Sharing</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            We do not sell, trade, rent, or disclose your booking details or phone numbers to third-party marketing companies. Your details are accessed only by the service dispatch desk and the technicians assigned to repair your household appliances.
          </p>

          <h2 className="text-xl font-bold text-primary mt-6">4. Contact Us</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
            If you have any questions or require more information about our privacy policy, do not hesitate to contact us at <strong>{companyDetails.email}</strong>.
          </p>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
