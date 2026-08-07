import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiX,
  FiClock,
  FiCpu,
  FiPhoneCall,
  FiArrowRight,
  FiZap,
  FiHome,
  FiBriefcase,
  FiDroplet,
  FiWind,
  FiThermometer,
  FiMaximize2,
} from "react-icons/fi";
import { acTypesData } from "../../data/acTypes";
import SectionTitle from "../ui/SectionTitle";
import { callNow } from "../../utils/helpers";
import Button from "../ui/Button";

const categoryConfig = {
  all: { label: "All Types", icon: FiWind, color: "bg-primary text-white" },
  residential: { label: "Residential", icon: FiHome, color: "bg-blue-600 text-white" },
  commercial: { label: "Commercial", icon: FiBriefcase, color: "bg-emerald-600 text-white" },
  eco: { label: "High Efficiency", icon: FiZap, color: "bg-amber-500 text-white" },
};

const ACCard = ({ ac, onClick }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.92 }}
    whileHover={{ y: -6 }}
    transition={{ type: "spring", stiffness: 260, damping: 22 }}
    onClick={() => onClick(ac)}
    className="group relative flex flex-col rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-accent/30 cursor-pointer transition-all duration-300 select-none"
  >
    {/* Image */}
    <div className="relative h-48 overflow-hidden flex-shrink-0">
      <img
        src={ac.image}
        alt={`${ac.name} air conditioner`}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

      {/* Tags overlay */}
      <div className="absolute top-3 right-3 flex flex-col gap-1.5">
        {ac.tags.includes("eco") && (
          <span className="flex items-center gap-1 px-2 py-1 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wide rounded-full">
            <FiZap className="w-2.5 h-2.5" /> Eco
          </span>
        )}
        {ac.tags.includes("commercial") && (
          <span className="flex items-center gap-1 px-2 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wide rounded-full">
            <FiBriefcase className="w-2.5 h-2.5" /> Commercial
          </span>
        )}
      </div>

      {/* AC Name bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-extrabold text-xl tracking-tight leading-tight drop-shadow-lg">
          {ac.name}
        </h3>
        <p className="text-slate-300 text-xs font-medium mt-0.5 flex items-center gap-1">
          <FiMaximize2 className="w-3 h-3 text-accent" /> {ac.specs.coverage}
        </p>
      </div>
    </div>

    {/* Body */}
    <div className="p-5 flex flex-col flex-grow">
      <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
        {ac.description}
      </p>

      {/* Key specs pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
          <FiCpu className="text-accent w-3 h-3" /> {ac.specs.compressor}
        </span>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
          <FiDroplet className="text-blue-500 w-3 h-3" /> {ac.specs.refrigerant}
        </span>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
          <FiZap className="text-amber-500 w-3 h-3" /> {ac.specs.efficiency}
        </span>
      </div>

      {/* Features preview */}
      <ul className="space-y-1.5 mb-4 border-t border-slate-100 pt-3">
        {ac.features.slice(0, 3).map((feat, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
            <span className="w-4 h-4 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
              <FiCheck className="w-2.5 h-2.5 stroke-[3]" />
            </span>
            {feat}
          </li>
        ))}
      </ul>

      {/* Footer CTA */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={(e) => { e.stopPropagation(); onClick(ac); }}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-primary border border-slate-200 rounded-xl hover:border-primary/40 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          View Details <FiArrowRight className="w-3 h-3" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); callNow(); }}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-white bg-accent hover:bg-accent-dark rounded-xl transition-colors cursor-pointer shadow-sm shadow-accent/20"
        >
          <FiPhoneCall className="w-3 h-3" /> Book Now
        </button>
      </div>
    </div>
  </motion.div>
);

const ACModal = ({ ac, onClose }) => {
  if (!ac) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.97 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        className="relative bg-white w-full sm:max-w-2xl lg:max-w-3xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col z-10"
      >
        {/* Hero image */}
        <div className="relative h-52 sm:h-64 flex-shrink-0">
          <img
            src={ac.image}
            alt={ac.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-white/10 hover:bg-white/25 backdrop-blur border border-white/20 rounded-full text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <FiX className="w-5 h-5" />
          </button>

          {/* Title */}
          <div className="absolute bottom-5 left-5 right-16">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {ac.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/20 border border-accent/30 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {ac.name}
            </h2>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-grow p-5 sm:p-7 space-y-6">

          {/* Description */}
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            {ac.details}
          </p>

          {/* Best For */}
          <div className="flex items-start gap-3 bg-accent/5 border border-accent/15 rounded-2xl p-4">
            <FiThermometer className="text-accent w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-accent mb-0.5">Best Suited For</p>
              <p className="text-sm text-slate-700 font-medium">{ac.bestFor}</p>
            </div>
          </div>

          {/* Specs grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Compressor", value: ac.specs.compressor, icon: FiCpu, color: "text-primary" },
              { label: "Refrigerant", value: ac.specs.refrigerant, icon: FiDroplet, color: "text-blue-500" },
              { label: "Coverage", value: ac.specs.coverage, icon: FiMaximize2, color: "text-emerald-600" },
              { label: "Efficiency", value: ac.specs.efficiency, icon: FiZap, color: "text-amber-500" },
            ].map((spec) => {
              const Icon = spec.icon;
              return (
                <div key={spec.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                  <div className={`flex items-center gap-1.5 mb-2 ${spec.color}`}>
                    <Icon className="w-4 h-4" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{spec.label}</span>
                  </div>
                  <p className="font-bold text-primary text-sm leading-tight">{spec.value}</p>
                </div>
              );
            })}
          </div>

          {/* Features */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Key Features & Capabilities</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ac.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <span className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FiCheck className="w-3 h-3 stroke-[3]" />
                  </span>
                  {feat}
                </div>
              ))}
            </div>
          </div>

          {/* Diagnostic Tips */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <FiClock className="text-amber-600 w-4 h-4" />
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                Maintenance Tips
              </h4>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed font-medium">{ac.diagnosticTips}</p>
            <p className="text-[10px] text-amber-700 font-bold uppercase tracking-wider mt-2">
              * Professional check recommended every 6 months
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-slate-100 bg-slate-50/80 p-4 sm:p-5 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-sm text-slate-700 font-semibold text-center sm:text-left">
            Need <span className="text-primary font-extrabold">{ac.name}</span> installation or repair?
          </p>
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 border border-slate-200 hover:border-slate-400 rounded-xl text-xs font-bold text-slate-600 bg-white transition-colors cursor-pointer"
            >
              Close
            </button>
            <Button
              variant="accent"
              onClick={() => { onClose(); callNow(); }}
              className="flex-1 sm:flex-none py-2.5 px-5 font-bold text-xs"
              icon={FiPhoneCall}
            >
              Book Service
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ACTypes = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedAC, setSelectedAC] = useState(null);

  const filteredData = acTypesData.filter((ac) => {
    if (activeFilter === "all") return true;
    return ac.tags.includes(activeFilter);
  });

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden select-none">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:28px_28px] opacity-40 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionTitle
          title="All Types of Air Conditioners"
          subtitle="Complete AC Portfolio"
          description="From compact window units to large commercial VRF systems — we install, repair, and service every type of air conditioning system with factory-certified precision."
        />

        {/* Category Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {Object.entries(categoryConfig).map(([key, config]) => {
            const Icon = config.icon;
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 cursor-pointer select-none border ${
                  isActive
                    ? `${config.color} border-transparent shadow-md`
                    : "bg-white text-slate-600 border-slate-200 hover:border-accent/40 hover:text-accent hover:bg-accent/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                {config.label}
                {!isActive && (
                  <span className="ml-0.5 text-[10px] font-extrabold text-slate-400 bg-slate-100 rounded-full w-5 h-5 flex items-center justify-center">
                    {key === "all" ? acTypesData.length : acTypesData.filter(a => a.tags.includes(key)).length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredData.map((ac) => (
              <ACCard key={ac.id} ac={ac} onClick={setSelectedAC} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredData.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <FiWind className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="font-semibold">No AC types in this category</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-primary rounded-3xl px-8 py-6 text-white shadow-xl shadow-primary/20">
            <div className="text-left">
              <p className="font-extrabold text-lg">Not sure which AC is right for you?</p>
              <p className="text-slate-300 text-sm mt-0.5">Our experts will help you choose the perfect cooling system for your space.</p>
            </div>
            <Button
              variant="accent"
              onClick={callNow}
              icon={FiPhoneCall}
              className="flex-shrink-0 py-3 px-6 font-bold shadow-lg shadow-accent/20 whitespace-nowrap"
            >
              Get Free Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedAC && <ACModal ac={selectedAC} onClose={() => setSelectedAC(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default ACTypes;
