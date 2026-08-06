import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { faqData } from "../../data/faq";
import Accordion from "../ui/Accordion";
import Button from "../ui/Button";

const FAQPreview = () => {
  // Preview first 4 items
  const previewFaqs = faqData.slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Summary text & quick CTA */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-2">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6 tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mb-6"></div>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-8">
            Have questions about repair timelines, visit charges, or warranty support in Karaikudi? We have compiled responses to common queries. If you don't find your answer here, feel free to give us a direct call or drop a WhatsApp message.
          </p>

          <Link to="/faq">
            <Button variant="outline" icon={FiArrowRight}>
              View All FAQs
            </Button>
          </Link>
        </div>

        {/* Right Side: Accordion items */}
        <div className="lg:col-span-7 w-full">
          <Accordion items={previewFaqs} />
        </div>
      </div>
    </section>
  );
};

export default FAQPreview;
