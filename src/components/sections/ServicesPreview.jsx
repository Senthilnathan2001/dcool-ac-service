import React from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { servicesData } from "../../data/services";
import { Card } from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

const ServicesPreview = () => {
  return (
    <section className="py-16 md:py-24 bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Appliance Services We Offer"
          subtitle="Our Expertise"
          description="We provide expert diagnostics, spare parts replacement, and repair services for leading home appliance brands. Select a service to see how we can assist you."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.slice(0, 3).map((service) => (
            <Card key={service.id} className="flex flex-col h-full overflow-hidden p-0 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              
              {/* Service Image banner */}
              <div className="relative h-56 overflow-hidden w-full group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Starting Price Tag */}
                <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl shadow">
                  Starts at {service.priceStarting}
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                <h3 className="font-extrabold text-xl text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-neutral-gray text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                  {service.shortDesc}
                </p>

                {/* Sub-services list (Preview first 4) */}
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Repair Capabilities:
                  </p>
                  <ul className="space-y-2">
                    {service.whatIsIncluded && service.whatIsIncluded.slice(0, 4).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-neutral-dark font-medium">
                        <FiCheck className="text-success mt-0.5 w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Detail Page Link */}
                <Link to={`/services#${service.id}`} className="mt-auto">
                  <Button variant="outline" className="w-full text-xs font-bold py-2 border-primary text-primary hover:bg-primary hover:text-white" icon={FiArrowRight}>
                    View Service Details
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
