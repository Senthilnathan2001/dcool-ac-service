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
  "Voltas": { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-100 text-orange-700", certified: true, accentHex: "#EA580C" },
  "Blue Star": { bg: "bg-blue-50", border: "border-blue-300", text: "text-blue-800", badge: "bg-blue-100 text-blue-800", certified: true, accentHex: "#1E40AF" },
  "O General": { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", badge: "bg-amber-100 text-amber-800", certified: true, accentHex: "#D97706" },
  "Hitachi": { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-100 text-rose-700", certified: true, accentHex: "#E11D48" },
  "Mitsubishi": { bg: "bg-red-50", border: "border-red-300", text: "text-red-800", badge: "bg-red-100 text-red-800", certified: true, accentHex: "#991B1B" },
  "Panasonic": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-600", certified: false, accentHex: "#2563EB" },
  "Godrej": { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700", certified: false, accentHex: "#059669" },
  "Whirlpool": { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700", badge: "bg-indigo-100 text-indigo-700", certified: false, accentHex: "#4338CA" },
  "Lloyd": { bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700", certified: false, accentHex: "#7C3AED" },
  "Haier": { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700", badge: "bg-cyan-100 text-cyan-700", certified: false, accentHex: "#0891B2" },
  "IFB": { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-700", badge: "bg-teal-100 text-teal-700", certified: false, accentHex: "#0D9488" },
  "Toshiba": { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700", badge: "bg-slate-100 text-slate-700", certified: false, accentHex: "#475569" },
};

const brandServiceMatrix = [
  { brand: "Daikin", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "LG", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: true },
  { brand: "Samsung", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: true },
  { brand: "Voltas", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "Blue Star", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "Carrier", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "O General", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "Hitachi", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "Mitsubishi", ac: true, fridge: false, washer: false, gas: true, pcb: true, certified: true },
  { brand: "Panasonic", ac: true, fridge: false, washer: true, gas: true, pcb: true, certified: false },
  { brand: "Godrej", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: false },
  { brand: "Whirlpool", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: false },
  { brand: "Lloyd", ac: true, fridge: false, washer: true, gas: true, pcb: true, certified: false },
  { brand: "Haier", ac: true, fridge: true, washer: true, gas: true, pcb: true, certified: false },
  { brand: "IFB", ac: true, fridge: false, washer: true, gas: true, pcb: true, certified: false },
  { brand: "Toshiba", ac: true, fridge: true, washer: false, gas: true, pcb: true, certified: false },
];

const brandMaintenanceTips = [
  { brand: "Daikin AC", category: "Inverter & Split AC", tips: ["Clean outdoor unit coil every 6 months", "Annual R-32 gas pressure check", "Daikin IntelliComfort PCBs require certified technician diagnostics", "Ensure soft brush cleaning for ultra-fine fins"] },
  { brand: "LG Appliances", category: "AC, Fridge & Washing Machine", tips: ["LG ThinQ ACs support Wi-Fi error code diagnostics", "LG direct-drive washing machines require annual drum leveling check", "LG refrigerators: defrost heater inspect every 2 years", "LG Dual Inverter compressors: annual refrigerant flow test"] },
  { brand: "Samsung Appliances", category: "AC, Refrigerator & Washing Machine", tips: ["Samsung Wind-Free ACs need monthly air filter wash", "Samsung QuickDrive washers: door gasket seal inspect every 18 months", "Samsung Twin Cooling fridge: drain pan check every year", "Samsung inverter PCBs require voltage stabilizer protection"] },
  { brand: "Voltas AC", category: "Split & Window AC", tips: ["Voltas AC filters require bi-weekly cleaning during peak summer", "Check Voltas capacitor health if compressor makes humming noise", "Outdoor Voltas condenser units need clear ventilation space"] },
  { brand: "O General AC", category: "Heavy Duty AC", tips: ["O General tropical compressors operate under extreme ambient heat — check gas pressure annually", "Use heavy-duty copper piping for long-distance runs", "Clean high-airflow blowers to maintain maximum CFM output"] },
  { brand: "Blue Star AC", category: "Commercial & Home AC", tips: ["Blue Star Precision cooling units require annual thermostat calibration", "Check drain pump operation on ceiling cassette units", "Inspect copper insulation on outdoor lines to prevent energy loss"] },
  { brand: "Hitachi AC", category: "Kampa & Inverter AC", tips: ["Hitachi Tropical Inverter ACs need pre-summer coil descaling", "Filter clean indicator alerts require prompt filter wash", "Inspect expansion valve on multi-split setups"] },
  { brand: "Carrier AC", category: "Split & Cassette AC", tips: ["Carrier Durakool condensers benefit from anti-corrosion spray", "Inspect fan motor bearings for quiet operation", "Regular coil jet-wash preserves high ISEER energy rating"] }
];

const partsCategories = [
  { name: "AC Compressors", icon: FiZap, desc: "Genuine rotary, twin rotary, and scroll compressors for all major AC brands. R-32, R-410a, R-22 compatible.", brands: "Daikin, LG, Samsung, Voltas, Carrier, O General, Hitachi" },
  { name: "PCB Control Boards", icon: FiTool, desc: "Original main inverter PCBs, power supply boards, and display modules for indoor & outdoor units.", brands: "LG, Samsung, Carrier, Blue Star, Daikin, Mitsubishi" },
  { name: "Compressor Capacitors & Relays", icon: FiCheckCircle, desc: "OEM dual capacitors, overload protectors, and start relays for AC, fridge, and washing machines.", brands: "All 16 Major Brands" },
  { name: "Refrigerator Spares", icon: FiShield, desc: "Thermostat sensors, magnetic door gaskets, evaporator fan motors, defrost heaters, and relays.", brands: "Godrej, Whirlpool, Samsung, LG, Haier, Toshiba" },
  { name: "Washing Machine Spares", icon: FiAward, desc: "Drum bearings, spider arms, inlet valves, drain pumps, door latches, and drive belts.", brands: "LG, Samsung, IFB, Whirlpool, Godrej, Panasonic" },
  { name: "Certified Refrigerants", icon: FiStar, desc: "Pure BEE-approved R-32, R-410a, R-290, R-134a cylinders from authorized gas manufacturers.", brands: "All Inverter & Non-Inverter AC Models" },
];

const BrandMaintenanceTipCard = ({ brand, category, tips }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left cursor-pointer hover:bg-slate-50 transition-colors"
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
        title="AC Brands We Repair & Service — Daikin, LG, Samsung, Voltas, O General | D Cool Karaikudi"
        description="D Cool Service Center provides doorstep AC repair & service for Daikin, LG, Samsung, Voltas, Blue Star, Carrier, O General, Hitachi, Mitsubishi, Panasonic, and more in Karaikudi with genuine OEM spare parts."
        canonical="/brands"
        keywords="Daikin AC service Karaikudi, LG AC repair Karaikudi, Samsung AC service Karaikudi, Voltas AC service Karaikudi, O General AC repair Karaikudi, Blue Star AC service Karaikudi, Carrier AC repair Karaikudi, Mitsubishi AC service Karaikudi, Hitachi AC repair Karaikudi"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        title="Appliance Brands We Service"
        subtitle="Authorized Doorstep Repair &amp; Genuine OEM Parts"
        breadcrumbs={breadcrumbs}
      />

      {/* BRAND GRID */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">All Brands Supported</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 tracking-tight">
              16 Major Appliance Brands Serviced in Karaikudi
            </h1>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray mt-4">
              We repair, install, and service Daikin, LG, Samsung, Voltas, Blue Star, Carrier, O General, Hitachi, Mitsubishi, Panasonic, Godrej, Whirlpool, Lloyd, Haier, IFB &amp; Toshiba — all with 100% genuine OEM spare parts.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-12">
            {brandsData.map((brand, idx) => {
              const config = brandColors[brand.name] || { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700", badge: "bg-slate-100 text-slate-700", certified: false };
              return (
                <motion.div
                  key={brand.id}
                  custom={idx * 0.03}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className={`relative flex flex-col items-center justify-center text-center p-4 sm:p-5 rounded-2xl border-2 ${config.bg} ${config.border} shadow-sm hover:shadow-md transition-all duration-300`}
                >
                  {config.certified && (
                    <div className="absolute -top-2.5 -right-2.5 bg-accent text-white text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      <FiAward className="w-2.5 h-2.5" /> Service Partner
                    </div>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-xl mb-2.5 ${config.badge} border ${config.border}`}>
                    {brand.name.charAt(0)}
                  </div>
                  <span className={`font-extrabold text-base tracking-tight mb-1 ${config.text}`}>{brand.name}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${config.badge}`}>{brand.category}</span>
                  <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
                    <FiCheckCircle className="text-emerald-500 w-3 h-3" /> OEM Spares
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
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Service Capabilities</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Brand Service Coverage Matrix</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">Comprehensive breakdown of repair and maintenance services offered per brand.</p>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-5 py-4 text-left font-bold">Brand Name</th>
                  <th className="px-4 py-4 text-center font-bold">AC Service &amp; Repair</th>
                  <th className="px-4 py-4 text-center font-bold">Refrigerator Repair</th>
                  <th className="px-4 py-4 text-center font-bold">Washing Machine</th>
                  <th className="px-4 py-4 text-center font-bold">AC Gas Charging</th>
                  <th className="px-4 py-4 text-center font-bold">Inverter PCB Fix</th>
                  <th className="px-4 py-4 text-center font-bold">OEM Parts Warranty</th>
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
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Authentic Spare Parts</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">OEM Genuine Parts Inventory</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              We stock original spare parts directly sourced from brand authorized channels across Sivaganga district.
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
                  <p className="text-xs font-bold text-accent">Supported Brands: {part.brands}</p>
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
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Brand-Specific AC &amp; Appliance Tips</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Click any brand below to read expert maintenance procedures recommended for optimal performance.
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
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Why OEM Spares Matter</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mt-4 mb-4 tracking-tight">Protect Your Appliance Warranty with OEM Parts</h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-4">
              Using duplicate or non-standard replacement parts can ruin modern inverter compressors, burn out electronic PCBs, and immediately void your manufacturer product warranty.
            </p>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              At D Cool Service Center, led by Manikandan S in Karaikudi, we strictly install 100% original factory spare parts with warranty tags. Whether you need a Daikin AC compressor, an LG washing machine drum seal, or a Voltas gas refill, we ensure factory-level reliability.
            </p>
          </div>
          <div className="bg-primary text-white rounded-3xl p-8 shadow-md">
            <h3 className="text-lg font-bold text-accent mb-5 flex items-center gap-2"><FiShield /> Our Quality Guarantee</h3>
            <ul className="space-y-4 text-sm">
              {[
                "30-Day Doorstep Service Warranty",
                "Manufacturer-backed Replacement Spares Warranties",
                "Pure Certified R-32 / R-410a / R-134a Gas Refills",
                "Upfront Transparent Pricing Cards",
                "Factory Trained Mechanics for Inverter PCBs",
                "Same-Day Doorstep Technician Dispatch in Karaikudi",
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
          <h2 className="text-3xl font-extrabold mb-4">Need Fast Repair for Your AC Brand?</h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            Our certified mechanics carry diagnostic kits and genuine spare parts for all 16 major brands directly to your home.
          </p>
          <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3.5 px-8 shadow-lg shadow-accent/20 font-bold">
            Call Support: +91 95002 52225
          </Button>
        </div>
      </section>
    </>
  );
};

export default Brands;
