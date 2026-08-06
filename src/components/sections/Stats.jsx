import React from "react";
import { motion } from "framer-motion";
import { companyDetails } from "../../data/company";
import { FiUsers, FiCpu, FiAward, FiSettings } from "react-icons/fi";

const Stats = () => {
  const icons = [FiUsers, FiCpu, FiAward, FiSettings];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="py-16 bg-[#0A2540] text-white select-none relative overflow-hidden">
      {/* Dynamic ambient overlays */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Compact stats grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {companyDetails.stats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-lg hover:border-accent/40 transition-all hover:bg-white/10 duration-300"
              >
                <div className="p-3 bg-white/10 rounded-xl text-accent mb-4">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                
                <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2 block">
                  {stat.value}
                </span>
                
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
        
      </div>
    </section>
  );
};

export default Stats;
