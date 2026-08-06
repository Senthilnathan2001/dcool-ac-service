import React from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { companyDetails } from "../../data/company";
import Button from "../ui/Button";

const AboutPreview = () => {
  const checkmarks = [
    "100% Doorstep Diagnostics & Repairs",
    "Certified Appliance Repair Mechanics",
    "Genuine OEM Spare Parts with Replacement Warranty",
    "Same-Day Response & On-Time Arrival",
    "Serving Residences & Commercial Businesses in Karaikudi"
  ];

  return (
    <section className="py-16 md:py-24 bg-neutral-light select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Photo Block with Experience Badge */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-4/3 lg:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80" 
              alt="D Cool Service Technician repairing air conditioner unit" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
            {/* Soft Dark Gradients overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 to-transparent pointer-events-none" />
          </div>

          {/* Floating Experience Badge */}
          <div className="absolute -bottom-6 -right-4 sm:right-6 bg-gradient-to-br from-accent to-accent-dark text-white rounded-xl p-5 shadow-lg border border-accent/20 flex flex-col items-center justify-center text-center">
            <span className="text-3xl sm:text-4xl font-extrabold leading-none">10+</span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-1">Years Local</span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest leading-none">Experience</span>
          </div>
        </div>

        {/* Right Side: Copywriting Content */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-2">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6 tracking-tight leading-tight">
            Karaikudi's Premier Appliance Repair & Maintenance Experts
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mb-6"></div>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-6">
            At <strong>{companyDetails.name}</strong>, we specialize in high-quality sales and service support for all kinds of Air Conditioners, Refrigerators, and Washing Machines. Over the past decade, we have earned the trust of over 3,500+ households and local businesses in Karaikudi by maintaining absolute repair honesty, using original parts, and delivering on our service commitments.
          </p>

          {/* Key Checklist */}
          <ul className="space-y-3 mb-8 w-full">
            {checkmarks.map((text, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm md:text-base text-neutral-dark font-medium">
                <span className="p-0.5 rounded-full bg-success/15 text-success mt-0.5 flex-shrink-0">
                  <FiCheck className="w-4 h-4 stroke-[3]" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          {/* Navigation Button */}
          <Link to="/about">
            <Button variant="primary" icon={FiArrowRight}>
              Learn More About Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
