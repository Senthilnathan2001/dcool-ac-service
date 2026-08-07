import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPhoneCall,
  FiMessageSquare,
  FiInfo,
  FiZap,
  FiSun,
  FiWind,
  FiDroplet,
  FiAlertTriangle,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import Accordion from "../components/ui/Accordion";
import { faqData } from "../data/faq";
import { callNow, openWhatsApp } from "../utils/helpers";
import Button from "../components/ui/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.5 } })
};

const FAQ = () => {
  const breadcrumbs = [{ name: "FAQ", path: "/faq" }];
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "AC Services", "Fridge & Washing Machine", "Pricing & Booking"];

  const filteredFaqs = faqData.filter((item) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "AC Services") return ["AC Repair", "AC Installation", "Gas Charging"].includes(item.category);
    if (activeCategory === "Fridge & Washing Machine") return ["Refrigerator Service", "Washing Machine Service"].includes(item.category);
    if (activeCategory === "Pricing & Booking") return ["Pricing", "Booking Process", "Warranty"].includes(item.category);
    return true;
  });

  const expertTips = [
    { icon: FiSun, title: "Summer AC Preparation", tip: "Get your AC serviced before April to avoid peak-season delays. Clean filters and check gas levels 4-6 weeks before summer begins.", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    { icon: FiWind, title: "Optimal Temperature Setting", tip: "Set your AC to 24°C for the best balance of comfort and energy savings. Every 1°C increase saves approximately 6% on power bills.", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
    { icon: FiDroplet, title: "Prevent Refrigerant Leaks", tip: "If your AC isn't cooling despite running, don't delay. A low refrigerant level causes compressor damage within weeks if left unattended.", color: "text-cyan-600", bg: "bg-cyan-50", border: "border-cyan-100" },
    { icon: FiZap, title: "Inverter AC Voltage Protection", tip: "Always use a voltage stabilizer with inverter ACs. Voltage fluctuations are the #1 cause of inverter PCB failures, which can cost ₹2,000–8,000 to repair.", color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" },
    { icon: FiAlertTriangle, title: "Fridge Not Cooling Warning Signs", tip: "If your fridge feels warm, ice is forming unusually, or you hear unusual clicking sounds, call for service immediately to prevent food spoilage and compressor damage.", color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
    { icon: FiCheckCircle, title: "Washing Machine Care Tips", tip: "Always use the correct quantity of HE detergent. Overloading the drum by more than 80% capacity is the leading cause of bearing failures in front-load machines.", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  ];

  const mythsAndFacts = [
    { myth: "Running AC 24/7 saves more energy than switching it on/off", fact: "FALSE — Modern inverter ACs are designed to be switched off when not needed. Leaving them running in empty rooms wastes significant electricity.", icon: FiX },
    { myth: "Lower temperature setting cools the room faster", fact: "FALSE — Your AC cools at the same rate regardless of setpoint. Setting 16°C vs 24°C doesn't cool faster; it just wastes energy reaching a colder temperature.", icon: FiX },
    { myth: "Refrigerators don't need regular servicing", fact: "FALSE — Fridges need coil cleaning, door seal inspection, and thermostat check every 12-18 months to maintain energy efficiency and prevent food spoilage.", icon: FiX },
    { myth: "You must service your AC only when it stops working", fact: "FALSE — Preventive maintenance every 6 months prevents 80% of breakdowns, significantly extends appliance lifespan, and maintains cooling efficiency.", icon: FiX },
  ];

  const pricingFacts = [
    { service: "AC Servicing (Basic Clean)", price: "₹400 – ₹600", note: "Filter clean, coil check, test run" },
    { service: "AC Gas Charging (R-32)", price: "₹1,200 – ₹1,800", note: "Includes leak test and top-up" },
    { service: "AC Repair (Minor – Sensor/Relay)", price: "₹600 – ₹1,200", note: "Diagnosis included" },
    { service: "AC Compressor Replacement", price: "₹4,000 – ₹12,000", note: "Depends on capacity and brand" },
    { service: "AC Installation", price: "₹1,500 – ₹2,500", note: "Includes bracket, pipe up to 3m" },
    { service: "Refrigerator Compressor Repair", price: "₹1,500 – ₹4,000", note: "Gas filling additional" },
    { service: "Washing Machine Drum Repair", price: "₹800 – ₹2,500", note: "Bearing, spider arm" },
    { service: "Washing Machine PCB/Motor", price: "₹1,000 – ₹3,500", note: "OEM parts used" },
  ];

  return (
    <>
      <SEO
        title="AC & Appliance Service FAQ — Common Questions Answered | D Cool Karaikudi"
        description="Find answers to frequently asked questions about AC repair, gas filling, refrigerator service, washing machine repair, pricing, and warranties at D Cool Service Center in Karaikudi."
        canonical="/faq"
        keywords="AC service FAQ Karaikudi, AC repair questions, refrigerator service FAQ, D Cool FAQ, appliance repair cost Karaikudi"
        breadcrumbs={breadcrumbs}
        faqs={faqData.slice(0, 10)}
      />

      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Help Center"
        breadcrumbs={breadcrumbs}
      />

      {/* Main FAQ Section */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12 bg-neutral-light p-2.5 rounded-2xl border border-slate-100 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer select-none ${
                  activeCategory === cat ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-primary">Answers to Common Queries</h1>
            <div className="w-10 h-1 bg-accent rounded-full mx-auto mt-2.5 mb-4"></div>
            <p className="text-xs sm:text-sm leading-relaxed text-neutral-gray max-w-lg mx-auto font-medium">
              Showing answers for <strong className="text-primary">{activeCategory}</strong> questions. Select tabs above to filter topics.
            </p>
          </div>

          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Accordion items={filteredFaqs} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Expert Tips Section */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Pro Tips</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Expert Appliance Care Tips</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
              Tips from our certified technicians to help you get the most out of your home appliances and avoid expensive repairs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertTips.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.08}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`${tip.bg} border ${tip.border} rounded-2xl p-6`}
                >
                  <div className={`flex items-center gap-3 mb-3 ${tip.color}`}>
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <h3 className="font-extrabold text-base text-primary">{tip.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{tip.tip}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Myths vs Facts */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Myth Busting</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Common Appliance Myths vs. Facts</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Misconceptions about home appliances can lead to costly mistakes. Here's what's really true.
            </p>
          </div>
          <div className="space-y-4">
            {mythsAndFacts.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.1}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-red-100 text-red-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-700 text-sm mb-2 line-through opacity-60">MYTH: {item.myth}</p>
                      <div className="flex items-start gap-2">
                        <FiCheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-700 font-medium leading-relaxed">{item.fact}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Transparency */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Pricing</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Transparent Pricing Guide</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              We believe in upfront, honest pricing. Here's a general guide to our service costs. Final price is confirmed after on-site diagnosis.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="grid grid-cols-3 bg-primary text-white px-6 py-4">
              <div className="font-bold text-sm text-slate-300 col-span-1">Service Type</div>
              <div className="font-extrabold text-center text-base">Price Range</div>
              <div className="font-bold text-center text-sm text-slate-300 hidden sm:block">Notes</div>
            </div>
            {pricingFacts.map((row, idx) => (
              <div key={idx} className={`grid grid-cols-3 px-6 py-4 items-center border-t border-slate-100 ${idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                <div className="text-sm font-semibold text-primary col-span-1">{row.service}</div>
                <div className="text-center text-sm font-bold text-accent">{row.price}</div>
                <div className="text-center text-xs text-slate-400 hidden sm:block">{row.note}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 text-center mt-4">* Prices vary based on brand, model, and parts availability. Call for exact quote.</p>
        </div>
      </section>

      {/* Still Have Questions? */}
      <section className="py-16 bg-white border-t border-slate-100 select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FiInfo className="w-10 h-10 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-primary mb-4">Still Have Questions?</h2>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-8 max-w-xl mx-auto font-semibold">
            Our customer support desk is active Monday–Saturday 9 AM to 8 PM. Call us directly or chat with a service agent on WhatsApp for immediate help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="primary" onClick={callNow} icon={FiPhoneCall} className="py-3.5 shadow">
              Call Support Now
            </Button>
            <Button variant="accent" onClick={() => openWhatsApp()} icon={FiMessageSquare} className="py-3.5 shadow">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
