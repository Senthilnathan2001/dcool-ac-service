import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiShield,
  FiAward,
  FiPhoneCall,
  FiChevronDown,
  FiChevronUp,
  FiStar,
  FiTool,
  FiZap,
} from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { brandsData } from "../data/brands";
import Button from "../components/ui/Button";
import { callNow } from "../utils/helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.5 } })
};

const brandColors = {
  "Daikin": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-700", certified: true, accentHex: "#1D4ED8" },
  "LG": { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", badge: "bg-red-100 text-red-700", certified: true, accentHex: "#DC2626" },
  "Samsung": { bg: "bg-slate-50", border: "border-slate-300", text: "text-slate-800", badge: "bg-slate-200 text-slate-700", certified: true, accentHex: "#334155" },
  "Carrier": { bg: "bg-sky-50", border: "border-sky-200", text: "text-sky-700", badge: "bg-sky-100 text-sky-700", certified: true, accentHex: "#0284C7" },
  "Voltas": { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-100 text-orange-700", certified: false, accentHex: "#EA580C" },
  "Blue Star": { bg: "bg-blue-50", border: "border-blue-300", text: "text-blue-800", badge: "bg-blue-100 text-blue-800", certified: false, accentHex: "#1E40AF" },
  "Whirlpool": { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700", badge: "bg-indigo-100 text-indigo-700", certified: false, accentHex: "#4338CA" },
  "Godrej": { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700", certified: false, accentHex: "#059669" },
  "Lloyd": { bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700", certified: false, accentHex: "#7C3AED" },
  "Haier": { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700", badge: "bg-cyan-100 text-cyan-700", certified: false, accentHex: "#0891B2" },
  "Hitachi": { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-100 text-rose-700", certified: false, accentHex: "#E11D48" },
  "Panasonic": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-600", certified: false, accentHex: "#2563EB" },
};

const brandServiceMatrix = [
  { brand: "Daikin", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "LG", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: true },
  { brand: "Samsung", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: true },
  { brand: "Carrier", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "Voltas", ac: true, fridge: false, washer: false, gas: true, pcb: false, certified: false },
  { brand: "Blue Star", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: false },
  { brand: "Whirlpool", ac: false, fridge: true, washer: true, gas: false, pcb: true, certified: false },
  { brand: "Godrej", ac: false, fridge: true, washer: true, gas: false, pcb: false, certified: false },
];

const brandMaintenanceTips = [
  { brand: "Daikin", category: "AC", tips: ["Clean filters every 2 weeks in summer", "Annual R-32 gas pressure check", "Daikin IntelliComfort PCBs require Daikin-certified technicians only", "Outdoor unit fins should be cleaned with soft brush only"] },
  { brand: "LG", category: "AC & All Appliances", tips: ["LG ThinQ ACs support Wi-Fi diagnostics — always check error codes", "LG direct-drive washing machines rarely need bearing replacement", "LG refrigerators: defrost heater check every 2 years", "LG Dual Inverter compressors: annual Freon check recommended"] },
  { brand: "Samsung", category: "AC & All Appliances", tips: ["Samsung Wind-Free ACs need monthly air purifier filter wash", "Samsung QuickDrive washers: drum gasket seal check every 18 months", "Samsung Twin Cooling fridge: drain pan cleaning every year", "Samsung inverter PCBs sensitive to voltage — stabilizer mandatory"] },
  { brand: "Voltas", category: "AC", tips: ["Voltas ACs are common for filter clogging — clean monthly", "Voltas compressors are noisy when gas is low — check refrigerant first", "Outdoor Tata Voltas units: UV-resistant cover in summer recommended"] },
];

const partsCategories = [
  { name: "AC Compressors", icon: FiZap, desc: "Genuine rotary and scroll compressors for all major AC brands. R-32 and R-410a compatible.", brands: "Daikin, LG, Samsung, Voltas, Carrier" },
  { name: "PCB Control Boards", icon: FiTool, desc: "Original main PCBs, inverter boards, and power supply boards for indoor and outdoor AC units.", brands: "LG, Samsung, Carrier, Blue Star, Daikin" },
  { name: "Compressor Relays", icon: FiCheckCircle, desc: "OEM capacitors, overload relays, and start components for all AC and refrigerator types.", brands: "All Major Brands" },
  { name: "Refrigerator Parts", icon: FiShield, desc: "Thermostat sensors, door seals, evaporator fans, defrost heaters, and damper controls.", brands: "Godrej, Whirlpool, Samsung, LG, Haier" },
  { name: "Washing Machine Parts", icon: FiAward, desc: "Drum bearings, motor brushes, water pumps, door gaskets, and suspension dampers.", brands: "LG, Samsung, Whirlpool, Godrej, Panasonic" },
  { name: "Refrigerants", icon: FiStar, desc: "BEE-approved R-32, R-410a, R-290, R-134a, and R-22 refrigerant cylinders from certified suppliers.", brands: "All AC Types Supported" },
];

const BrandMaintenanceTipCard = ({ brand, category, tips }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
      >
        <div>
          <span className="font-extrabold text-primary text-base">{brand}</span>
          <span className="ml-2 text-xs text-slate-400 font-medium">— {category}</span>
        </div>
        {open ? <FiChevronUp className="text-accent flex-shrink-0" /> : <FiChevronDown className="text-slate-400 flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-slate-100">
          <ul className="space-y-2 mt-4">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                <FiCheckCircle className="text-emerald-500 w-4 h-4 flex-shrink-0 mt-0.5" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const Brands = () => {
  const breadcrumbs = [{ name: "Brands", path: "/brands" }];

  return (
    <>
      <SEO
        title="AC Brands We Service — Daikin, LG, Samsung, Carrier & More | D Cool Karaikudi"
        description="D Cool Service Center services Daikin, LG, Samsung, Carrier, Voltas, Blue Star, Whirlpool, Godrej, and more. Genuine OEM parts, certified technicians, 30-day warranty in Karaikudi."
        canonical="/brands"
        keywords="Daikin AC service Karaikudi, LG AC repair Karaikudi, Samsung AC service Karaikudi, Voltas service Karaikudi, AC brands Karaikudi, OEM parts Karaikudi"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        title="Appliance Brands We Service"
        subtitle="Genuine OEM Parts"
        breadcrumbs={breadcrumbs}
      />

      {/* BRAND GRID */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">All Brands</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 tracking-tight">
              12+ Major Brands Serviced with OEM Parts
            </h1>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray mt-4">
              We service, install, and troubleshoot appliances from India's leading brands using factory-recommended protocols and 100% genuine replacement parts to preserve your product warranty.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
            {brandsData.map((brand, idx) => {
              const config = brandColors[brand.name] || { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700", badge: "bg-slate-100 text-slate-700", certified: false };
              return (
                <motion.div
                  key={brand.id}
                  custom={idx * 0.05}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className={`relative flex flex-col items-center justify-center text-center p-5 rounded-2xl border-2 ${config.bg} ${config.border} shadow-sm hover:shadow-md transition-all duration-300`}
                >
                  {config.certified && (
                    <div className="absolute -top-2.5 -right-2.5 bg-accent text-white text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      <FiAward className="w-2.5 h-2.5" /> Certified
                    </div>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-xl mb-3 ${config.badge} border ${config.border}`}>
                    {brand.name.charAt(0)}
                  </div>
                  <span className={`font-extrabold text-base tracking-tight mb-1 ${config.text}`}>{brand.name}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${config.badge}`}>{brand.category}</span>
                  <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
                    <FiCheckCircle className="text-emerald-500 w-3 h-3" /> OEM Parts
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICE MATRIX */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Coverage</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Brand Service Coverage Matrix</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">Which services we provide for each major brand.</p>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-5 py-4 text-left font-bold">Brand</th>
                  <th className="px-4 py-4 text-center font-bold">AC Service</th>
                  <th className="px-4 py-4 text-center font-bold">Fridge</th>
                  <th className="px-4 py-4 text-center font-bold">Washing Machine</th>
                  <th className="px-4 py-4 text-center font-bold">Gas Charging</th>
                  <th className="px-4 py-4 text-center font-bold">PCB Repair</th>
                  <th className="px-4 py-4 text-center font-bold">Certified</th>
                </tr>
              </thead>
              <tbody>
                {brandServiceMatrix.map((row, idx) => (
                  <tr key={idx} className={`border-t border-slate-100 ${idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}>
                    <td className="px-5 py-3.5 font-bold text-primary">{row.brand}</td>
                    {["ac", "fridge", "washer", "gas", "pcb", "certified"].map((key) => (
                      <td key={key} className="px-4 py-3.5 text-center">
                        {row[key]
                          ? <FiCheckCircle className="w-5 h-5 text-emerald-500 mx-auto" />
                          : <span className="text-slate-300 text-lg font-bold">—</span>
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* OEM PARTS SHOWCASE */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Spare Parts</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">OEM Genuine Parts We Stock</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              We source all spare parts directly from authorized distributors to ensure quality and warranty validity.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partsCategories.map((part, idx) => {
              const Icon = part.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.08}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-extrabold text-primary text-base">{part.name}</h3>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">{part.desc}</p>
                  <p className="text-xs font-bold text-accent">Available for: {part.brands}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRAND MAINTENANCE TIPS */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Care Guides</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Brand-Specific Maintenance Tips</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Click on any brand below to see maintenance tips specific to that appliance brand.
            </p>
          </div>
          <div className="space-y-3">
            {brandMaintenanceTips.map((tip, idx) => (
              <BrandMaintenanceTipCard key={idx} {...tip} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY GENUINE OEM PARTS */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Why OEM Matters</span>
            <h2 className="text-2xl font-extrabold text-primary mt-4 mb-4 tracking-tight">Why Genuine OEM Parts Matter?</h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-4">
              Using generic or duplicate replacement parts can compromise the efficiency of your cooling units, result in motherboard short circuits, and permanently void manufacturer product warranties.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              At D Cool, we source spares directly from brand authorized distributors in Karaikudi. Whether it's a Daikin compressor, an LG washing machine drum bearing, or a Samsung fridge relay, we ensure you receive high-quality original components that preserve your appliance warranty.
            </p>
          </div>
          <div className="bg-primary text-white rounded-3xl p-8 shadow-md">
            <h3 className="text-lg font-bold text-accent mb-5 flex items-center gap-2"><FiShield />Our Service Guarantee</h3>
            <ul className="space-y-4 text-sm">
              {[
                "30-Day Doorstep Service Warranty",
                "Manufacturer-backed Spare Parts Warranties",
                "Original R-32 / R-410a Refrigerants Only",
                "No Hidden Pricing or Surprise Charges",
                "Post-Service 24-Hour Follow-up Support",
                "Certified Technician On Every Service Call",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <FiCheckCircle className="text-emerald-400 w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-gradient-to-r from-primary to-primary-light text-white select-none text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold mb-4">Need Service for Your Brand?</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            Whatever brand you own, our certified technicians have the expertise and parts to fix it right the first time.
          </p>
          <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3.5 px-8 shadow-lg shadow-accent/20 font-bold">
            Call Now: +91 95002 52225
          </Button>
        </div>
      </section>
    </>
  );
};

export default Brands;
