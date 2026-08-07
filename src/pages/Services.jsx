import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPhoneCall,
  FiCheckCircle,
  FiTrendingUp,
  FiCheck,
  FiCompass,
  FiShield,
  FiClock,
  FiAward,
  FiStar,
  FiMessageSquare,
  FiZap,
  FiHome,
  FiTool,
  FiAlertCircle,
} from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { servicesData } from "../data/services";
import { callNow, openWhatsApp } from "../utils/helpers";
import Button from "../components/ui/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.5 } })
};

const Services = () => {
  const location = useLocation();
  const breadcrumbs = [{ name: "Services", path: "/services" }];
  const [activeTabs, setActiveTabs] = useState({});

  useEffect(() => {
    const initialTabs = {};
    servicesData.forEach((s) => { initialTabs[s.id] = "included"; });
    setActiveTabs(initialTabs);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => { element.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100);
      }
    }
  }, [location]);

  const handleTabChange = (serviceId, tabName) => {
    setActiveTabs((prev) => ({ ...prev, [serviceId]: tabName }));
  };

  const serviceGuarantees = [
    { title: "30-Day Repair Warranty", desc: "All repairs are covered by our 30-day warranty. If the same issue recurs, we fix it free of charge.", icon: FiShield, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Same-Day Service", desc: "Book before 12 PM and get a technician at your doorstep on the same day in Karaikudi.", icon: FiClock, color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "No Hidden Charges", desc: "We provide upfront pricing with full transparency. The price we quote is the price you pay.", icon: FiAward, color: "text-amber-600", bg: "bg-amber-50" },
    { title: "OEM Genuine Parts", desc: "We use only manufacturer-approved original spare parts from authorized distributors.", icon: FiCheckCircle, color: "text-violet-600", bg: "bg-violet-50" },
    { title: "Expert Technicians", desc: "Factory-trained mechanics with 5-12 years of hands-on experience on all major brands.", icon: FiStar, color: "text-rose-600", bg: "bg-rose-50" },
    { title: "Eco-Friendly Practices", desc: "We use BEE-approved eco refrigerants and dispose of old refrigerants responsibly.", icon: FiZap, color: "text-cyan-600", bg: "bg-cyan-50" },
  ];

  const bookingProcess = [
    { step: "01", title: "Book Online or Call", desc: "Contact us via call, WhatsApp, or our online booking form. Tell us your appliance and issue.", icon: FiPhoneCall },
    { step: "02", title: "Technician Assigned", desc: "We assign the nearest qualified technician based on your location and appliance type.", icon: FiTool },
    { step: "03", title: "Doorstep Visit", desc: "Our technician arrives at your home on time with all diagnostic tools and spare parts.", icon: FiHome },
    { step: "04", title: "Diagnosis & Quote", desc: "We diagnose the problem, explain the issue clearly, and give you a transparent price quote.", icon: FiAlertCircle },
    { step: "05", title: "Repair & Testing", desc: "With your approval, we carry out the repair using genuine parts and run full load tests.", icon: FiCheckCircle },
  ];

  const serviceComparison = [
    { feature: "Diagnostic Visit", basic: "₹200–350", premium: "Free with repair" },
    { feature: "Service Warranty", basic: "15 Days", premium: "30 Days" },
    { feature: "Parts Used", basic: "OEM / Equivalent", premium: "100% OEM Genuine" },
    { feature: "Response Time", basic: "Same Day", premium: "Priority 2-Hour Dispatch" },
    { feature: "Post-Service Follow-up", basic: "None", premium: "24-hr Follow-up Call" },
    { feature: "Emergency Availability", basic: "Business Hours", premium: "24/7 Emergency Line" },
  ];

  const serviceTestimonials = [
    { name: "Rajesh Kumar", area: "Sekkalai, Karaikudi", review: "Excellent service! My inverter AC was not cooling properly. The technician diagnosed the PCB fault within minutes and fixed it the same day. Very professional.", service: "AC Repair", stars: 5 },
    { name: "Priya Subramanian", area: "Subramaniyapuram, Karaikudi", review: "Very fast and reliable washing machine repair. They came within 2 hours of booking and fixed the drum bearing issue completely. Will definitely call again.", service: "Washing Machine Repair", stars: 5 },
    { name: "Arun Pandian", area: "Devakottai", review: "Got my new AC installed perfectly. The technician was very careful about the bracket placement and copper piping quality. No gas leaks. Great work!", service: "AC Installation", stars: 5 },
  ];

  return (
    <>
      <SEO
        title="AC Repair, Installation & Gas Filling Services — D Cool Karaikudi"
        description="Professional AC installation, repair, gas charging, refrigerator service, and washing machine repair in Karaikudi. Same-day doorstep service. 30-day warranty. Call +91 95002 52225."
        canonical="/services"
        keywords="AC service Karaikudi, AC repair Karaikudi, AC installation Karaikudi, gas charging Karaikudi, refrigerator repair Karaikudi, washing machine service Karaikudi"
        breadcrumbs={breadcrumbs}
        serviceName="AC Repair & Home Appliance Service"
        serviceDesc="Professional doorstep AC repair, installation, gas charging, refrigerator and washing machine services in Karaikudi by certified technicians."
      />

      <PageBanner
        title="Professional Appliance Services"
        subtitle="Doorstep Sales &amp; Service"
        breadcrumbs={breadcrumbs}
      />

      {/* SERVICE GUARANTEE STRIP */}
      <section className="py-14 md:py-20 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Our Promise
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 tracking-tight">
              The D Cool Service Guarantee
            </h2>
            <p className="text-slate-500 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
              Every service we provide comes backed by our quality commitments. No surprises, no excuses — just reliable professional service.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceGuarantees.map((g, idx) => {
              const Icon = g.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.08}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-sm transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${g.bg}`}>
                    <Icon className={`w-6 h-6 ${g.color}`} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-primary text-base mb-1">{g.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{g.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="py-14 md:py-20 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 tracking-tight">
              Simple 5-Step Booking Process
            </h2>
            <p className="text-slate-500 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
              Getting your appliance repaired is simple and stress-free with D Cool Service Center.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {bookingProcess.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.1}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative text-center"
                >
                  {idx < bookingProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-0.5 bg-accent/20" />
                  )}
                  <div className="w-16 h-16 bg-accent text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md shadow-accent/20">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent block mb-1">{step.step}</span>
                  <h3 className="font-extrabold text-primary text-base mb-1">{step.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES LIST */}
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
                {/* Image Block */}
                <div className={`lg:col-span-5 ${!isEven ? "lg:order-2" : ""} sticky top-28`}>
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-4/3 relative group">
                    <img
                      src={service.image}
                      alt={`${service.title} in Karaikudi by D Cool Service`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-4 right-4 bg-accent text-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg border border-accent-light/10">
                      Starts at {service.priceStarting}
                    </div>
                  </div>
                </div>

                {/* Content Block */}
                <div className={`lg:col-span-7 ${!isEven ? "lg:order-1" : ""} space-y-6`}>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                      Certified Diagnostic Standard
                    </span>
                    <h2 className="text-3xl font-extrabold text-primary tracking-tight">{service.title}</h2>
                  </div>
                  <p className="text-neutral-gray text-sm md:text-base leading-relaxed">{service.longDesc}</p>

                  {/* Interactive Tabs */}
                  <div className="bg-neutral-light p-1 rounded-2xl flex border border-slate-100/60 overflow-x-auto">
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
                          className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer select-none whitespace-nowrap px-2 ${
                            isSelected ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary hover:bg-white/40"
                          }`}
                        >
                          <Icon className={isSelected ? "text-accent" : "text-slate-400"} />
                          <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="min-h-[180px] bg-slate-50/50 border border-slate-100 rounded-3xl p-6">
                    <AnimatePresence mode="wait">
                      {currentTab === "included" && (
                        <motion.div key="included" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="space-y-3">
                          <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Scope of Operations:</h3>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.whatIsIncluded.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-dark font-medium leading-tight">
                                <span className="p-0.5 rounded-full bg-accent/10 text-accent mt-0.5 flex-shrink-0"><FiCheck className="w-3.5 h-3.5 stroke-[3]" /></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                      {currentTab === "benefits" && (
                        <motion.div key="benefits" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="space-y-3">
                          <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Service Advantages:</h3>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.benefits.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-dark font-medium leading-tight">
                                <span className="p-0.5 rounded-full bg-emerald-500/10 text-emerald-600 mt-0.5 flex-shrink-0"><FiCheck className="w-3.5 h-3.5 stroke-[3]" /></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                      {currentTab === "process" && (
                        <motion.div key="process" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="space-y-4">
                          <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-1">Step-by-Step Flow:</h3>
                          <div className="space-y-3.5">
                            {service.serviceProcess.map((step, idx) => (
                              <div key={idx} className="flex gap-3.5 items-start">
                                <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">{idx + 1}</span>
                                <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed font-semibold">{step}</p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                      {currentTab === "whyUs" && (
                        <motion.div key="whyUs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="space-y-3">
                          <h3 className="text-sm font-extrabold uppercase text-slate-400 tracking-wider mb-2">Our Guarantees:</h3>
                          <ul className="space-y-3">
                            {service.whyChooseOurService.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-dark font-medium leading-tight">
                                <span className="p-0.5 rounded-full bg-blue-500/10 text-blue-600 mt-0.5 flex-shrink-0"><FiCheck className="w-3.5 h-3.5 stroke-[3]" /></span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3 px-6 shadow-md shadow-accent/20">
                    Book {service.title} Now
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SERVICE COMPARISON TABLE */}
      <section className="py-14 md:py-20 bg-neutral-light select-none">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Compare Plans
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Basic vs. Premium Service</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Choose the service level that best fits your needs and budget.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="grid grid-cols-3 bg-primary text-white px-6 py-4">
              <div className="font-bold text-sm text-slate-300">Feature</div>
              <div className="font-extrabold text-center text-base">Basic Service</div>
              <div className="font-extrabold text-center text-base text-accent">Premium Service</div>
            </div>
            {serviceComparison.map((row, idx) => (
              <div key={idx} className={`grid grid-cols-3 px-6 py-4 items-center border-t border-slate-100 ${idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                <div className="text-sm font-semibold text-primary">{row.feature}</div>
                <div className="text-center text-sm text-slate-500">{row.basic}</div>
                <div className="text-center text-sm font-bold text-accent">{row.premium}</div>
              </div>
            ))}
            <div className="grid grid-cols-3 px-6 py-4 bg-slate-50 border-t border-slate-100 items-center">
              <div className="text-xs text-slate-400 font-semibold italic">* Subject to on-site diagnosis</div>
              <div className="text-center">
                <button
                  onClick={callNow}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary border border-slate-300 hover:border-primary hover:bg-primary hover:text-white px-4 py-2 rounded-xl transition-all cursor-pointer"
                >
                  Book Basic
                </button>
              </div>
              <div className="text-center">
                <button
                  onClick={callNow}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-accent hover:bg-accent-dark px-4 py-2 rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  Book Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY SERVICE SECTION */}
      <section className="py-14 md:py-20 bg-primary text-white select-none relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,107,53,0.15),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/20 border border-accent/30 rounded-full">
                <span className="w-2 h-2 bg-red-400 rounded-full animate-ping" />
                24/7 Emergency Service
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                AC Breakdown? We Come to You Anytime.
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Air conditioning emergencies don't wait for business hours. That's why our emergency support line is active 24 hours a day, 7 days a week. Whether it's a midnight AC failure or a Sunday breakdown, we dispatch qualified technicians immediately.
              </p>
              <ul className="space-y-3">
                {["Immediate phone consultation (free)", "Technician dispatched within 2 hours", "Emergency gas leak detection & containment", "All major brands covered"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                    <FiCheck className="text-accent flex-shrink-0 w-4 h-4" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3 px-6 shadow-lg shadow-accent/20">
                  Call Emergency Line
                </Button>
                <Button variant="outline" onClick={() => openWhatsApp("Emergency AC service needed")} icon={FiMessageSquare} className="py-3 px-6 border-white text-white hover:bg-white hover:text-primary">
                  WhatsApp Now
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Response Time", value: "< 2 Hours", icon: FiClock },
                { label: "Availability", value: "24 / 7", icon: FiZap },
                { label: "Coverage Areas", value: "12+ Areas", icon: FiHome },
                { label: "Experience", value: "10+ Years", icon: FiAward },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                    <Icon className="text-accent w-7 h-7 mx-auto mb-3" />
                    <div className="text-2xl font-extrabold text-white mb-1">{stat.value}</div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="py-14 md:py-20 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Customer Reviews
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceTestimonials.map((t, idx) => (
              <motion.div
                key={idx}
                custom={idx * 0.1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(t.stars)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed flex-grow mb-4">"{t.review}"</p>
                <div className="border-t border-slate-200 pt-3">
                  <p className="font-bold text-primary text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.area}</p>
                  <span className="inline-block mt-1.5 text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full uppercase tracking-wider">{t.service}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-gradient-to-r from-primary to-primary-light text-white select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Book Your Service?</h2>
          <p className="text-slate-300 mb-8 leading-relaxed max-w-xl mx-auto">
            Call us now or book via WhatsApp. Our team is ready to dispatch a certified technician to your doorstep today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3.5 px-8 shadow-lg shadow-accent/20 font-bold">
              Call Now: {"+91 95002 52225"}
            </Button>
            <Button variant="outline" onClick={() => openWhatsApp()} icon={FiMessageSquare} className="py-3.5 px-8 border-white text-white hover:bg-white hover:text-primary font-bold">
              WhatsApp Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
