import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiPhoneCall, FiAward } from "react-icons/fi";
import { companyDetails } from "../../data/company";
import { callNow } from "../../utils/helpers";
import Button from "../ui/Button";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-primary text-white overflow-hidden py-12 md:py-20 select-none">
      {/* Background image & dark gradient overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 z-0" 
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary to-transparent opacity-95 z-0" />
      
      {/* Visual neon ambient gradients */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-3xl -z-5" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-accent/10 blur-3xl -z-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Info */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start"
        >
          {/* Trust Badges */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-accent/20 border border-accent/30 text-accent font-bold text-xs uppercase tracking-wider rounded-full">
              <FiPhoneCall className="animate-pulse" /> 24/7 Emergency Support
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-bold text-xs uppercase tracking-wider rounded-full">
              <FiAward /> ISO Certified Service
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Stay Cool with Karaikudi's <span className="text-accent">Expert HVAC</span> Services
          </motion.h1>

          <motion.p 
            variants={itemVariants} 
            className="text-base sm:text-lg md:text-xl text-slate-300 max-w-xl mb-8 leading-relaxed"
          >
            Doorstep installation, repair, and gas refilling for Air Conditioners, Refrigerators, and Washing Machines. Over 10 years of trusted local service.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto">
            <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="w-full sm:w-auto text-center justify-center">
              Book Doorstep Repair
            </Button>
            <Link to="/services" className="w-full sm:w-auto">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary w-full text-center justify-center">
                Explore Services
              </Button>
            </Link>
          </motion.div>

          {/* Trusted Brand Logos Banner preview */}
          <motion.div variants={itemVariants} className="border-t border-slate-800 pt-6 w-full">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
              We service all major brands
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-slate-500 text-sm font-bold">
              <span>Daikin</span>
              <span>LG</span>
              <span>Samsung</span>
              <span>Carrier</span>
              <span>Voltas</span>
              <span>Blue Star</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side Stats Panel */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, delay: 0.4 }}
          className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-4"
        >
          {companyDetails.stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col justify-center text-center shadow-lg hover:border-accent/30 transition-all hover:bg-white/10"
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-accent mb-1">
                {stat.value}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
          <div className="col-span-2 bg-gradient-to-r from-accent to-accent-dark rounded-2xl p-6 flex items-center justify-between shadow-lg">
            <div>
              <h3 className="font-extrabold text-white text-lg">Need Immediate Help?</h3>
              <p className="text-xs text-orange-100 font-medium">Get a technician on-site in 2 hours.</p>
            </div>
            <button 
              onClick={callNow}
              className="p-3 bg-white text-accent hover:bg-slate-50 rounded-full transition-transform hover:scale-105 cursor-pointer shadow-md"
              aria-label="Call Emergency Service"
            >
              <FiPhoneCall className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
