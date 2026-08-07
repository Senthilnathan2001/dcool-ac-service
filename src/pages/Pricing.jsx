import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiCheck, 
  FiInfo, 
  FiPhoneCall, 
  FiHelpCircle, 
  FiCalendar,
  FiGrid,
  FiList,
  FiStar,
  FiAward
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { pricingData } from "../data/pricing";
import { callNow, openWhatsApp } from "../utils/helpers";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";

const Pricing = () => {
  const breadcrumbs = [{ name: "Pricing" }];
  const [activeCategory, setActiveCategory] = useState(pricingData[0].id);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'table'

  const activeCategoryData = pricingData.find(c => c.id === activeCategory);

  // Helper to check if a service should be highlighted
  const isHighlighted = (title) => {
    const popularServices = [
      "AC Full Water Service",
      "Inverter AC Attending & Charging",
      "Double Door Gas Charging",
      "Chemical Wash Full Service"
    ];
    return popularServices.includes(title);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const handleBookService = () => {
    window.location.href = "/contact";
  };

  return (
    <>
      <SEO
        title="Transparent AC & Appliance Repair Pricing in Karaikudi | D Cool Service"
        description="View official association-authorized service pricing for AC repair, gas charging, refrigerator repair, and washing machine servicing in Karaikudi. No hidden fees — D Cool Service Center."
        canonical="/pricing"
        keywords="AC repair price Karaikudi, AC gas charging cost Karaikudi, refrigerator repair cost Karaikudi, washing machine repair price Karaikudi, D Cool service tariff"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        title="Transparent Service Tariff"
        subtitle="Association Authorized Pricing"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* View Mode Toggle & Category Selector Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12 border-b border-slate-100 pb-8">
            {/* Left side: Category Tabs */}
            <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start w-full lg:w-auto">
              {pricingData.map((category) => {
                const Icon = category.icon;
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer select-none border ${
                      isSelected
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100 hover:text-primary"
                    }`}
                  >
                    <Icon className={isSelected ? "text-accent" : "text-slate-400"} />
                    <span>{category.category}</span>
                  </button>
                );
              })}
            </div>

            {/* Right side: View Mode Toggle */}
            <div className="flex bg-neutral-light border border-slate-100 p-1 rounded-2xl flex-shrink-0 select-none">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-primary shadow-sm"
                    : "text-slate-500 hover:text-primary"
                }`}
                title="Grid Card View"
              >
                <FiGrid />
                <span>Cards</span>
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white text-primary shadow-sm"
                    : "text-slate-500 hover:text-primary"
                }`}
                title="Table List View"
              >
                <FiList />
                <span>Table</span>
              </button>
            </div>
          </div>

          {/* Active Category Description Header */}
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase text-accent tracking-widest px-3.5 py-1 bg-accent/10 rounded-full inline-block">
              Price List
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-primary mt-3 mb-2">
              {activeCategoryData.category}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed font-semibold">
              {activeCategoryData.description}
            </p>
          </div>

          {/* Pricing Grid or Table View */}
          <AnimatePresence mode="wait">
            {viewMode === "grid" ? (
              // 1. Card Grid Layout
              <motion.div
                key={`${activeCategory}-grid`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
              >
                {activeCategoryData.services.map((service, idx) => {
                  const highlighted = isHighlighted(service.title);
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className="h-full"
                    >
                      <Card 
                        className={`relative overflow-hidden h-full flex flex-col justify-between p-6 sm:p-8 rounded-3xl border transition-all duration-300 ${
                          highlighted 
                            ? "border-accent/40 bg-gradient-to-br from-white to-orange-50/10 shadow-md ring-2 ring-accent/10" 
                            : "border-slate-100/60 shadow-sm"
                        }`}
                      >
                        {/* Highlight Tag */}
                        {highlighted && (
                          <div className="absolute top-0 left-0 bg-accent text-white px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest rounded-br-2xl flex items-center gap-1 shadow-sm">
                            <FiStar className="fill-white" /> Bestseller
                          </div>
                        )}

                        {/* Price Badge */}
                        <div className={`absolute top-0 right-0 px-4 py-2.5 text-sm font-extrabold rounded-bl-3xl border-l border-b ${
                          highlighted 
                            ? "bg-accent/20 border-accent/20 text-accent" 
                            : "bg-primary/5 border-slate-150 text-primary"
                        }`}>
                          Starts at {service.price}
                        </div>

                        {/* Card Title */}
                        <div className={`mb-4 pr-24 ${highlighted ? "pt-4" : ""}`}>
                          <h4 className="font-extrabold text-lg sm:text-xl text-primary leading-tight flex items-center gap-2">
                            {service.title}
                          </h4>
                        </div>

                        {/* Short Description */}
                        <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed mb-6 font-semibold flex-grow">
                          {service.shortDesc}
                        </p>

                        {/* What's Included */}
                        <div className="mb-6 bg-slate-50/50 rounded-2xl p-4 border border-slate-100/50">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">Service Scope:</span>
                          <ul className="space-y-2">
                            {service.whatsIncluded.map((inc, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-dark font-medium leading-tight">
                                <FiCheck className="text-[#25D366] w-3.5 h-3.5 mt-0.5 flex-shrink-0 stroke-[3]" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Optional Notes */}
                        {service.notes && (
                          <div className="border-t border-slate-150 pt-4 mt-auto">
                            <p className="text-[10px] text-neutral-gray font-medium flex items-start gap-1">
                              <FiInfo className="text-accent flex-shrink-0 w-3 h-3 mt-0.5" />
                              <span><strong className="text-primary">Note:</strong> {service.notes}</span>
                            </p>
                          </div>
                        )}
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              // 2. Table Layout
              <motion.div
                key={`${activeCategory}-table`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="max-w-5xl mx-auto overflow-hidden rounded-3xl border border-slate-100 shadow-sm"
              >
                {/* Desktop View Table */}
                <div className="hidden md:block overflow-x-auto bg-white">
                  <table className="min-w-full divide-y divide-slate-100">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">Service Option</th>
                        <th scope="col" className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider">What's Included & Details</th>
                        <th scope="col" className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider">Starting Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {activeCategoryData.services.map((service, idx) => {
                        const highlighted = isHighlighted(service.title);
                        return (
                          <tr 
                            key={idx} 
                            className={`hover:bg-slate-50/50 transition-colors ${
                              highlighted ? "bg-orange-50/20 font-semibold" : ""
                            }`}
                          >
                            {/* Service Title */}
                            <td className="px-6 py-5 whitespace-nowrap align-top">
                              <div className="flex items-center gap-2">
                                {highlighted && <FiStar className="text-accent fill-accent w-4 h-4 flex-shrink-0" />}
                                <span className="font-extrabold text-sm sm:text-base text-primary">
                                  {service.title}
                                </span>
                              </div>
                              {service.notes && (
                                <p className="text-[10px] text-slate-400 mt-1 font-medium max-w-[200px] leading-relaxed">
                                  * {service.notes}
                                </p>
                              )}
                            </td>
                            {/* Details & Scope */}
                            <td className="px-6 py-5 align-top">
                              <p className="text-xs sm:text-sm text-slate-500 font-semibold mb-2">
                                {service.shortDesc}
                              </p>
                              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2">
                                {service.whatsIncluded.map((inc, i) => (
                                  <span key={i} className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-neutral-dark font-medium">
                                    <FiCheck className="text-[#25D366] w-3 h-3 stroke-[3]" />
                                    {inc}
                                  </span>
                                ))}
                              </div>
                            </td>
                            {/* Price */}
                            <td className="px-6 py-5 whitespace-nowrap text-right align-top">
                              <span className={`text-base font-extrabold ${highlighted ? "text-accent" : "text-primary"}`}>
                                {service.price}
                              </span>
                              <span className="text-[10px] text-slate-400 block mt-0.5">Standard Rate</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile view table fallback (Cards stack) */}
                <div className="block md:hidden divide-y divide-slate-100 bg-white">
                  {activeCategoryData.services.map((service, idx) => (
                    <div key={idx} className="p-5 space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-bold text-sm text-primary">{service.title}</h4>
                        <span className="text-xs font-bold text-accent whitespace-nowrap bg-accent/15 px-2.5 py-1 rounded-lg">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-semibold">{service.shortDesc}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.whatsIncluded.map((inc, i) => (
                          <span key={i} className="inline-flex items-center gap-1 bg-slate-50 border border-slate-100 px-2 py-1 rounded-lg text-[9px] text-slate-600 font-medium">
                            <FiCheck className="text-[#25D366]" /> {inc}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            )}
          </AnimatePresence>

          {/* Association disclaimer below pricing */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mt-16 bg-amber-50/70 backdrop-blur border border-amber-200/80 rounded-3xl p-5 sm:p-6 flex items-start gap-4 shadow-sm"
          >
            <div className="p-2.5 bg-amber-100/80 text-amber-700 rounded-2xl flex-shrink-0">
              <FiInfo className="w-5.5 h-5.5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm sm:text-base text-amber-950 mb-1">Important Pricing Notice:</h4>
              <p className="text-xs sm:text-sm text-amber-800 leading-relaxed font-semibold">
                Prices shown are standard service charges. Final pricing may vary depending on inspection, spare parts requirements, and additional repair complexities. Replaced components and structural material transport will be billed separately.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* "Need Help Choosing a Service?" bottom section */}
      <section className="py-16 md:py-20 bg-primary text-white select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left content */}
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/20 border border-accent/30 rounded-full">
                <FiHelpCircle className="w-3.5 h-3.5" />
                Expert Consultation
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Not Sure Which Service You Need?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Not sure if your AC needs a normal cleaning or a full chemical jet-wash? Or which gas is inside your double-door fridge? Our diagnostics help desk can assist you over phone or WhatsApp — for free.
              </p>
              <ul className="space-y-2">
                {["Free pre-service consultation by phone", "Expert advice on which service is best for your appliance", "Transparent pricing — no surprises on-site"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-200 font-medium">
                    <span className="w-5 h-5 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <FiCheck className="w-3 h-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Right CTA */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-7 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-accent/20 text-accent rounded-2xl flex items-center justify-center">
                  <FiCalendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-extrabold text-white text-base">Book a Service Today</p>
                  <p className="text-slate-400 text-xs">Same-day technician available</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Button 
                  variant="accent" 
                  onClick={callNow} 
                  icon={FiPhoneCall}
                  className="w-full font-bold py-3.5 justify-center shadow-md shadow-accent/20"
                >
                  Call Now: +91 95002 52225
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => openWhatsApp("Hi D Cool, I have some questions about appliance repair pricing.")}
                  icon={FaWhatsapp}
                  className="w-full font-bold py-3.5 justify-center border-white/30 text-white hover:bg-white/10"
                >
                  WhatsApp Chat
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleBookService} 
                  icon={FiCalendar}
                  className="w-full font-bold py-3 justify-center border-white/20 text-slate-300 hover:bg-white/10 hover:text-white text-sm"
                >
                  Fill Booking Form
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
