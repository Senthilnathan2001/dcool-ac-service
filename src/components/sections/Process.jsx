import React from "react";
import { motion } from "framer-motion";
import { FiCalendar, FiTruck, FiSearch, FiSliders, FiSmile } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";

const Process = () => {
  const steps = [
    {
      step: "01",
      title: "Book Service",
      description: "Schedule a doorstep visit via our online booking form, direct call, or quick WhatsApp message.",
      icon: FiCalendar,
      color: "from-blue-500 to-indigo-500",
      shadow: "shadow-blue-500/10"
    },
    {
      step: "02",
      title: "Technician Visit",
      description: "A certified, background-verified technician arrives at your home with state-of-the-art tools.",
      icon: FiTruck,
      color: "from-indigo-500 to-purple-500",
      shadow: "shadow-indigo-500/10"
    },
    {
      step: "03",
      title: "Diagnostic Inspection",
      description: "We inspect your appliance, identify the root fault, and provide an upfront itemized cost estimate.",
      icon: FiSearch,
      color: "from-purple-500 to-pink-500",
      shadow: "shadow-purple-500/10"
    },
    {
      step: "04",
      title: "Precision Repair",
      description: "Upon approval, we fix the appliance immediately using 100% genuine OEM replacement parts.",
      icon: FiSliders,
      color: "from-pink-500 to-orange-500",
      shadow: "shadow-pink-500/10"
    },
    {
      step: "05",
      title: "Happiness Guaranteed",
      description: "We test appliance performance under load and offer a 30-day post-service warranty cover.",
      icon: FiSmile,
      color: "from-orange-500 to-emerald-500",
      shadow: "shadow-orange-500/10"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white select-none overflow-hidden relative">
      {/* Dynamic ambient shapes */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-50/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Our Systematic Work Process"
          subtitle="How It Works"
          description="We make doorstep appliance repair convenient and transparent. From booking to satisfaction, here is our 5-step commitment."
        />

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 relative"
        >
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-blue-500 via-pink-500 to-emerald-500" 
            />
          </div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex flex-col items-center text-center relative group"
              >
                {/* Step Circle with Icon */}
                <div className="relative mb-6">
                  {/* Step index badge */}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-100 text-slate-500 font-extrabold text-xs flex items-center justify-center border border-white shadow-sm group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    {step.step}
                  </span>

                  {/* Icon Frame */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} p-0.5 shadow-lg ${step.shadow} group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center text-slate-700 group-hover:bg-transparent group-hover:text-white transition-colors duration-300">
                      <Icon className="w-8 h-8 transition-transform duration-300 group-hover:rotate-6" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-extrabold text-lg text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-neutral-gray text-xs md:text-sm leading-relaxed px-2">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
