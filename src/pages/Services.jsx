import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiPhoneCall, 
  FiCheckCircle, 
  FiTrendingUp, 
  FiCheck, 
  FiCompass, 
  FiShield 
} from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { servicesData } from "../data/services";
import { callNow } from "../utils/helpers";
import Button from "../components/ui/Button";

const Services = () => {
  const location = useLocation();
  const breadcrumbs = [{ name: "Services" }];
  const [activeTabs, setActiveTabs] = useState({});

  // Initialize active sub-section tab for each service category card
  useEffect(() => {
    const initialTabs = {};
    servicesData.forEach((s) => {
      initialTabs[s.id] = "included"; // Default tab is 'What's Included'
    });
    setActiveTabs(initialTabs);
  }, []);

  // Auto scroll to hashed elements (e.g. /services#ac-installation)
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  const handleTabChange = (serviceId, tabName) => {
    setActiveTabs((prev) => ({
      ...prev,
      [serviceId]: tabName
    }));
  };

  return (
    <>
      <SEO
        title="Our Services"
        description="Comprehensive list of home appliance service fees and repair procedures for Air Conditioners, Fridges, and Washing Machines in Karaikudi."
        canonical="/services"
        breadcrumbs={breadcrumbs}
      />
      
      <PageBanner
        title="Professional Appliance Services"
        subtitle="Sales & Service"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 md:py-24 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 0;
            const currentTab = activeTabs[service.id] || "included";

            return (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-28 pb-16 border-b border-slate-100 last:border-b-0 last:pb-0"
              >
                {/* 1. Image Block */}
                <div className={`lg:col-span-5 ${!isEven ? "lg:order-2" : ""} sticky top-28`}>
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-4/3 relative group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-4 right-4 bg-accent text-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg border border-accent-light/10">
                      Starts at {service.priceStarting}
                    </div>
                  </div>
                </div>

                {/* 2. Content & Interactivity Block */}
                <div className={`lg:col-span-7 ${!isEven ? "lg:order-1" : ""} space-y-6`}>
                  
                  {/* Category Header */}
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                      Certified Diagnostic Standard
                    </span>
                    <h2 className="text-3xl font-extrabold text-primary tracking-tight">
                      {service.title}
                    </h2>
                  </div>

                  {/* Main Long Description */}
                  <p className="text-neutral-gray text-sm md:text-base leading-relaxed">
                    {service.longDesc}
                  </p>

                  {/* Interactive Sub-sections Tabs */}
                  <div className="bg-neutral-light p-1 rounded-2xl flex border border-slate-100/60">
                    {[
                      { id: "included", label: "What's Included", icon: FiCheckCircle },
                      { id: "benefits", label: "Benefits", icon: FiTrendingUp },
                      { id: "process", label: "Service Process", icon: FiCompass },
                      { id: "whyUs", label: "Why Choose Us", icon: FiShield }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isSelected = currentTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabChange(service.id, tab.id)}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer select-none ${
                            isSelected
                              ? "bg-white text-primary shadow-sm"
                              : "text-slate-500 hover:text-primary hover:bg-white/40"
                          }`}
                        >
                          <Icon className={isSelected ? "text-accent" : "text-slate-400"} />
                          <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab Contents Frame */}
                  <div className="min-h-[180px] bg-slate-50/50 border border-slate-100 rounded-3xl p-6">
                    <AnimatePresence mode="wait">
                      {currentTab === "included" && (
                        <motion.div
                          key="included"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3"
                        >
                          <h4 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Scope of Operations:</h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.whatIsIncluded.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-dark font-medium leading-tight">
                                <span className="p-0.5 rounded-full bg-accent/10 text-accent mt-0.5 flex-shrink-0">
                                  <FiCheck className="w-3.5 h-3.5 stroke-[3]" />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}

                      {currentTab === "benefits" && (
                        <motion.div
                          key="benefits"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3"
                        >
                          <h4 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Service Advantages:</h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.benefits.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-dark font-medium leading-tight">
                                <span className="p-0.5 rounded-full bg-success/10 text-success mt-0.5 flex-shrink-0">
                                  <FiCheck className="w-3.5 h-3.5 stroke-[3]" />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}

                      {currentTab === "process" && (
                        <motion.div
                          key="process"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-4"
                        >
                          <h4 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-1">Step-by-Step Flow:</h4>
                          <div className="space-y-3.5">
                            {service.serviceProcess.map((step, idx) => (
                              <div key={idx} className="flex gap-3.5 items-start">
                                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                                  {idx + 1}
                                </span>
                                <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed font-semibold">
                                  {step}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {currentTab === "whyUs" && (
                        <motion.div
                          key="whyUs"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-3"
                        >
                          <h4 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Our Guarantees:</h4>
                          <ul className="space-y-3">
                            {service.whyChooseOurService.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-dark font-medium leading-tight">
                                <span className="p-0.5 rounded-full bg-blue-500/10 text-blue-600 mt-0.5 flex-shrink-0">
                                  <FiCheck className="w-3.5 h-3.5 stroke-[3]" />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Call-to-Action Trigger */}
                  <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3 px-6 shadow-md shadow-accent/20">
                    Book {service.title} Now
                  </Button>

                </div>
              </div>
            );
          })}
          
        </div>
      </section>
    </>
  );
};

export default Services;
