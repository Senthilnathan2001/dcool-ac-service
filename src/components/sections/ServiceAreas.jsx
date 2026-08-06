import React from "react";
import { motion } from "framer-motion";
import { FiMapPin, FiNavigation } from "react-icons/fi";
import { companyDetails } from "../../data/company";
import SectionTitle from "../ui/SectionTitle";

const ServiceAreas = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 15 }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-neutral-light select-none relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionTitle
          title="Service Coverage Areas"
          subtitle="Locations We Serve"
          description="We provide swift doorstep appliance repairs across Karaikudi and surrounding municipalities of Sivaganga district."
        />

        {/* Areas Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {companyDetails.serviceAreas.map((area, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                borderColor: "rgba(255, 107, 53, 0.3)",
                boxShadow: "0 8px 20px -8px rgba(10, 37, 64, 0.08)"
              }}
              className="flex items-center gap-3 bg-white border border-slate-100 px-5 py-4 rounded-xl shadow-sm transition-all duration-350"
            >
              <div className="p-2 bg-accent/15 text-accent rounded-lg flex-shrink-0">
                <FiMapPin className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm text-primary truncate">
                {area}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Coverage callout note */}
        <div className="mt-12 text-center max-w-lg mx-auto bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex items-center justify-center gap-3.5">
          <div className="p-2 bg-success/15 text-success rounded-full flex-shrink-0">
            <FiNavigation className="w-4 h-4 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed font-semibold text-left">
            Don't see your locality listed? <span className="text-primary font-bold">Call support</span>. We often accommodate neighboring town requests.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ServiceAreas;
