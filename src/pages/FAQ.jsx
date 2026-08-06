import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhoneCall, FiMessageSquare, FiInfo } from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import Accordion from "../components/ui/Accordion";
import { faqData } from "../data/faq";
import { callNow, openWhatsApp } from "../utils/helpers";
import Button from "../components/ui/Button";

const FAQ = () => {
  const breadcrumbs = [{ name: "FAQ" }];
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "AC Services", "Fridge & Washing Machine", "Pricing & Booking"];

  // Filter FAQs based on activeCategory
  const filteredFaqs = faqData.filter((item) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "AC Services") {
      return ["AC Repair", "AC Installation", "Gas Charging"].includes(item.category);
    }
    if (activeCategory === "Fridge & Washing Machine") {
      return ["Refrigerator Service", "Washing Machine Service"].includes(item.category);
    }
    if (activeCategory === "Pricing & Booking") {
      return ["Pricing", "Booking Process", "Warranty"].includes(item.category);
    }
    return true;
  });

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Find answers to common questions about appliance repair services, inspection fees, and warranties offered by D Cool in Karaikudi."
        canonical="/faq"
        breadcrumbs={breadcrumbs}
      />
      
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Help Center"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 bg-white select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* FAQ Categories Selection */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12 bg-neutral-light p-2.5 rounded-2xl border border-slate-100 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer select-none ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-650 hover:bg-slate-100 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">Answers to Common Queries</h2>
            <div className="w-10 h-1 bg-accent rounded-full mx-auto mt-2.5 mb-4"></div>
            <p className="text-xs sm:text-sm leading-relaxed text-neutral-gray max-w-lg mx-auto font-medium">
              Showing answers for <strong className="text-primary">{activeCategory}</strong> questions. Select tabs above to filter topics.
            </p>
          </div>

          {/* Accordion List with AnimatePresence */}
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

      {/* Direct Contact Help Block */}
      <section className="py-16 bg-neutral-light border-t border-slate-100 select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-extrabold text-primary mb-4">Still Have Questions?</h3>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-8 max-w-xl mx-auto font-semibold">
            Our customer support desk is active. Feel free to call us directly or click to chat with a service agent on WhatsApp.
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
