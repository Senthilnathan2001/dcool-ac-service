import React from "react";
import { motion } from "framer-motion";
import { FiCheckCircle, FiAward } from "react-icons/fi";
import { brandsData } from "../../data/brands";

// Brand color accents for visual richness & corporate design
const brandColors = {
  "Daikin": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-700", certified: true },
  "LG": { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", badge: "bg-red-100 text-red-700", certified: true },
  "Samsung": { bg: "bg-slate-50", border: "border-slate-300", text: "text-slate-800", badge: "bg-slate-200 text-slate-700", certified: true },
  "Carrier": { bg: "bg-sky-50", border: "border-sky-200", text: "text-sky-700", badge: "bg-sky-100 text-sky-700", certified: true },
  "Voltas": { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-100 text-orange-700", certified: true },
  "Blue Star": { bg: "bg-blue-50", border: "border-blue-300", text: "text-blue-800", badge: "bg-blue-100 text-blue-800", certified: true },
  "O General": { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", badge: "bg-amber-100 text-amber-800", certified: true },
  "Hitachi": { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-100 text-rose-700", certified: true },
  "Mitsubishi": { bg: "bg-red-50", border: "border-red-300", text: "text-red-800", badge: "bg-red-100 text-red-800", certified: true },
  "Panasonic": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-600", certified: false },
  "Godrej": { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700", certified: false },
  "Whirlpool": { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700", badge: "bg-indigo-100 text-indigo-700", certified: false },
  "Lloyd": { bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700", certified: false },
  "Haier": { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700", badge: "bg-cyan-100 text-cyan-700", certified: false },
  "IFB": { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-700", badge: "bg-teal-100 text-teal-700", certified: false },
  "Toshiba": { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700", badge: "bg-slate-100 text-slate-700", certified: false },
};

const BrandCard = ({ brand, delay = 0 }) => {
  const config = brandColors[brand.name] || {
    bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700", badge: "bg-slate-100 text-slate-700", certified: false
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`relative flex flex-col items-center justify-center text-center p-4 sm:p-5 rounded-2xl border-2 ${config.bg} ${config.border} shadow-sm hover:shadow-md transition-all duration-300 group cursor-default`}
    >
      {/* Certified badge */}
      {config.certified && (
        <div className="absolute -top-2.5 -right-2.5 bg-accent text-white text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
          <FiAward className="w-2.5 h-2.5" /> Service Partner
        </div>
      )}

      {/* Brand initial badge */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-xl mb-2.5 ${config.badge} border ${config.border}`}>
        {brand.name.charAt(0)}
      </div>

      {/* Brand name */}
      <span className={`font-extrabold text-base tracking-tight mb-1 ${config.text}`}>
        {brand.name}
      </span>

      {/* Category tag */}
      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${config.badge}`}>
        {brand.category}
      </span>

      {/* OEM checkmark */}
      <div className="mt-2.5 flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
        <FiCheckCircle className="text-emerald-500 w-3 h-3" />
        OEM Parts Support
      </div>
    </motion.div>
  );
};

const Brands = () => {
  const stats = [
    { value: "16+", label: "Major Brands Serviced" },
    { value: "100%", label: "Genuine OEM Parts" },
    { value: "9+", label: "Certified Service Partners" },
    { value: "10+", label: "Years Parts Expertise" },
  ];

  return (
    <section className="py-16 md:py-20 bg-white border-y border-slate-100 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
            All Major Brands Supported
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 mb-3 tracking-tight">
            Appliance Brands We Repair &amp; Service
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            We deliver doorstep AC repair, installation, gas filling, refrigerator service, and washing machine repair for all top Indian and international brands with 100% genuine OEM spare parts.
          </p>
        </div>

        {/* Brand Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8 gap-4 mb-12">
          {brandsData.map((brand, idx) => (
            <BrandCard key={brand.id} brand={brand} delay={idx * 0.03} />
          ))}
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-primary rounded-3xl p-6 md:p-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl font-extrabold text-accent mb-1">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Brands;
