import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiInfo, FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { pricingData } from "../../data/pricing";
import PricingCard from "../ui/PricingCard";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { callNow, openWhatsApp } from "../../utils/helpers";

/**
 * Modern, responsive, and premium pricing section.
 * Renders the service pricing cards dynamically from pricingData,
 * lists core trust factors, states inspection terms, offers instant call/chat CTA,
 * and displays a sticky footer bar when scrolling.
 */
const PricingSection = () => {
  const sectionRef = useRef(null);
  const [showSticky, setShowSticky] = useState(false);

  // Setup intersection observer to toggle sticky booking bar when section is active but scrolled down
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show sticky bar when pricing section is active and its top is scrolled past
        const topOfSectionScrolledPast = entry.boundingClientRect.top < 0;
        setShowSticky(!entry.isIntersecting && topOfSectionScrolledPast);
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleBookService = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/contact";
    }
  };

  // Framer Motion container variants for staggering card entries
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const trustFactors = [
    {
      title: "Why Choose Us",
      desc: "Karaikudi's most reliable HVAC sales & support team, backed by over 10 years of stellar doorstep repairs.",
    },
    {
      title: "Genuine Spare Parts",
      desc: "We exclusively install original OEM replacement parts with warranty tags for long-term cooling efficiency.",
    },
    {
      title: "Experienced Technicians",
      desc: "Certified, background-verified diagnostic mechanics trained to troubleshoot all major brands and models.",
    },
    {
      title: "Doorstep Service",
      desc: "Our mobile diagnostic vans carry tools directly to your house. Save time while we work in your living room.",
    },
    {
      title: "Affordable Pricing",
      desc: "We follow association tariff cards strictly, offering honest price estimates and absolutely zero hidden costs.",
    },
    {
      title: "Fast Response",
      desc: "Enjoy same-day technicians on-site within 2 to 4 hours, plus prioritized 24/7 support for AC breakdowns.",
    },
  ];

  return (
    <section 
      ref={sectionRef} 
      id="pricing-section"
      className="py-16 md:py-24 bg-neutral-light relative select-none scroll-mt-20 overflow-hidden"
    >
      {/* Decorative gradient blur background rings */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <SectionTitle
          title="Transparent Service Pricing"
          subtitle="Price Catalog"
          description="Honest tariff cards authorized by the local AC & Refrigerator Service Welfare Association. No surprise fees, just quality craft."
        />

        {/* Pricing Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pricingData.map((categoryData) => (
            <PricingCard key={categoryData.id} categoryData={categoryData} />
          ))}
        </motion.div>

        {/* Informative Inspection Disclaimer */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mt-12 bg-amber-50/70 backdrop-blur border border-amber-200/80 rounded-2xl p-4 sm:p-5 flex items-start gap-4 shadow-sm"
        >
          <div className="p-2 bg-amber-100/80 text-amber-700 rounded-lg flex-shrink-0">
            <FiInfo className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm sm:text-base text-amber-900 mb-0.5">Please Note:</h4>
            <p className="text-xs sm:text-sm text-amber-800 leading-relaxed font-medium">
              Prices may vary depending on inspection and spare parts requirements. Transport and extra materials are billed separately.
            </p>
          </div>
        </motion.div>

        {/* Why Choose Us trust grid */}
        <div className="mt-24 pt-16 border-t border-slate-200/60">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-accent">
              Premium Guarantee
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-primary mt-2">
              Why Karaikudi Chooses D Cool
            </h3>
            <div className="w-12 h-1 bg-accent rounded-full mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trustFactors.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-3.5 hover:shadow-md transition-shadow duration-300"
              >
                <div className="p-1.5 bg-success/10 text-success rounded-full flex-shrink-0">
                  <FiCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-primary mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Call-To-Action Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary to-primary-light text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden mt-20"
        >
          {/* Decorative shapes */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-accent/15 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />
          
          <div className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
            <span className="bg-white/10 border border-white/20 text-accent font-extrabold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              Instant Scheduling
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Need AC Service Today?
            </h3>
            <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-lg leading-relaxed">
              Book a same-day technician visit. We troubleshoot issues immediately, using high-precision diagnostics.
            </p>
            
            {/* CTA buttons row */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Button 
                variant="accent" 
                onClick={callNow} 
                icon={FiPhoneCall}
                className="w-full sm:w-auto font-bold py-3.5 shadow-md shadow-accent/20 hover:shadow-accent/40"
              >
                Call Now
              </Button>
              <Button 
                variant="white" 
                onClick={() => openWhatsApp("Hi D Cool Service, I would like to schedule a doorstep repair/inspection.")} 
                icon={FaWhatsapp}
                className="w-full sm:w-auto font-bold text-primary hover:bg-slate-50 flex items-center justify-center gap-2"
              >
                WhatsApp Us
              </Button>
              <Button 
                variant="outline" 
                onClick={handleBookService} 
                className="w-full sm:w-auto font-bold border-white/30 text-white hover:bg-white/10 hover:border-white/60"
              >
                Book Service
              </Button>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Sticky Bottom Glassmorphism Bar */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-6 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 max-w-lg bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-2xl rounded-2xl sm:rounded-full px-5 py-3.5 z-50 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-success animate-ping" />
              <div>
                <p className="text-xs font-bold text-primary">D Cool Service Center</p>
                <p className="text-[10px] text-neutral-gray font-semibold">Karaikudi Doorstep Booking Active</p>
              </div>
            </div>
            
            <div className="flex gap-2 w-full sm:w-auto">
              <button 
                onClick={callNow} 
                className="flex-1 sm:flex-initial bg-primary hover:bg-primary-light text-white text-xs font-bold p-2.5 rounded-xl sm:rounded-full transition-colors flex items-center justify-center gap-1.5 select-none cursor-pointer"
                title="Call Now"
              >
                <FiPhoneCall /> Call
              </button>
              <button 
                onClick={() => openWhatsApp()} 
                className="flex-1 sm:flex-initial bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold p-2.5 rounded-xl sm:rounded-full transition-colors flex items-center justify-center gap-1.5 select-none cursor-pointer"
                title="WhatsApp Us"
              >
                <FaWhatsapp className="w-3.5 h-3.5" /> WhatsApp
              </button>
              <button 
                onClick={handleBookService} 
                className="flex-1 sm:flex-initial bg-accent hover:bg-accent-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl sm:rounded-full transition-colors select-none cursor-pointer text-center"
              >
                Book Service
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PricingSection;
