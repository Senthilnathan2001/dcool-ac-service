import React from "react";
import { motion } from "framer-motion";
import { FiPhoneCall, FiAlertTriangle, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { companyDetails } from "../../data/company";
import { callNow, openWhatsApp } from "../../utils/helpers";
import Button from "../ui/Button";

const EmergencyACService = () => {
  return (
    <section className="py-16 md:py-20 select-none relative overflow-hidden bg-[#0A2540]">
      {/* Visual background details */}
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=1200&q=80')` }} />
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-slate-900/90 to-primary/95 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text content block */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent font-extrabold text-xs uppercase tracking-widest">
              <FiAlertTriangle className="animate-bounce" /> Urgent Support Active
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              24/7 Emergency AC breakdown service in Karaikudi
            </h2>
            
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              Is your cooling system completely dead? Or is water dripping directly onto electrical boards? D Cool Service Center offers prioritized standby technicians for sudden compressor failures, PCB short circuits, and critical AC repairs.
            </p>
            
            {/* Highlights bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-300 text-sm">
              <div className="flex items-center gap-2.5">
                <FiClock className="text-accent flex-shrink-0" />
                <span>Technician dispatched within 60 mins</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiPhoneCall className="text-emerald-400 flex-shrink-0" />
                <span>Direct line to Manikandan S</span>
              </div>
            </div>
          </div>

          {/* Action CTAs Block */}
          <div className="lg:col-span-5 w-full flex flex-col items-center justify-center p-6 bg-slate-900/40 border border-slate-850 rounded-2xl text-center space-y-6">
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Fast Escalation Hotlines</span>
              <p className="text-2xl font-extrabold text-white mt-1">{companyDetails.phone}</p>
              <p className="text-[10px] text-accent font-semibold mt-1">GPay Active for instant parts procurement</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Button 
                variant="accent" 
                onClick={callNow} 
                icon={FiPhoneCall}
                className="w-full justify-center py-3.5 shadow-md shadow-accent/20"
              >
                Call Support Now
              </Button>
              <Button 
                variant="outline" 
                onClick={() => openWhatsApp("Emergency Request: My AC is broken and needs immediate attention.")} 
                icon={FaWhatsapp}
                className="w-full justify-center border-white/20 text-white hover:bg-white/10"
              >
                WhatsApp Emergency
              </Button>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default EmergencyACService;
