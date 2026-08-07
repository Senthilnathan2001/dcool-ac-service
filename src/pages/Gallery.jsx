import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiMapPin, FiMaximize2, FiFilter, FiPhoneCall, FiMessageSquare, FiStar, FiCamera } from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import Button from "../components/ui/Button";
import { callNow, openWhatsApp } from "../utils/helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.5 } })
};

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState(null);
  const breadcrumbs = [{ name: "Gallery", path: "/gallery" }];

  const categories = ["All", "AC Installation", "AC Repair", "AC Gas Filling", "Refrigerator", "Washing Machine"];

  const galleryItems = [
    { id: 1, title: "Split AC Gas Charging (R-32)", location: "Sekkalai Road, Karaikudi", category: "AC Gas Filling", image: "/images/ac-gas-charging.jpg" },
    { id: 2, title: "Washing Machine Tub Chemical Cleaning", location: "Subramaniyapuram, Karaikudi", category: "Washing Machine", image: "https://images.pexels.com/photos/8774414/pexels-photo-8774414.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 3, title: "Single Door Fridge Gas Charging", location: "Devakottai, Karaikudi", category: "Refrigerator", image: "https://images.unsplash.com/photo-1571175487738-f15b4f66a949?auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Inverter AC Condenser Bracket Fitting", location: "Kottaiyur, Karaikudi", category: "AC Installation", image: "/images/ac-installation.jpg" },
    { id: 5, title: "Window AC Jet Pump Wet Wash", location: "New Town, Karaikudi", category: "AC Repair", image: "/images/ac-cleaning.jpg" },
    { id: 6, title: "Double Door Defrost Sensor Troubleshooting", location: "College Road, Karaikudi", category: "Refrigerator", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" },
    { id: 7, title: "Split AC Compressor Bracket Installation", location: "Senjai, Karaikudi", category: "AC Installation", image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80" },
    { id: 8, title: "AC Evaporator Leak Brazing & Repair", location: "Alagappapuram, Karaikudi", category: "AC Repair", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80" },
    { id: 9, title: "Washing Machine Suspension Damper Fitting", location: "Railway Station Area, Karaikudi", category: "Washing Machine", image: "https://images.pexels.com/photos/8774555/pexels-photo-8774555.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 10, title: "Cassette AC Filter Deep Clean", location: "Subramaniyapuram, Karaikudi", category: "AC Repair", image: "/images/hero-bg.jpg" },
    { id: 11, title: "New Daikin Inverter AC Setup", location: "Pallathur, Sivaganga", category: "AC Installation", image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=800&q=80" },
    { id: 12, title: "LG Side-by-Side Fridge Repair", location: "Kottaiyur, Karaikudi", category: "Refrigerator", image: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80" },
  ];

  const filteredItems = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  const beforeAfterProjects = [
    {
      title: "Split AC Deep Chemical Cleaning",
      location: "Sekkalai Road, Karaikudi",
      before: "/images/ac-cleaning.jpg",
      after: "/images/ac-installation.jpg",
      desc: "Complete indoor unit jet wash and chemical cleaning. Improved cooling efficiency by 35% after service.",
    },
    {
      title: "Inverter AC Full System Overhaul",
      location: "College Road, Karaikudi",
      before: "/images/ac-gas-charging.jpg",
      after: "/images/hero-bg.jpg",
      desc: "Gas recharge, filter replacement, and PCB checkup. AC now running at full capacity.",
    },
  ];

  const stats = [
    { value: "4,500+", label: "Successful Repairs" },
    { value: "3,800+", label: "Happy Customers" },
    { value: "10+", label: "Years Experience" },
    { value: "12+", label: "Technicians" },
  ];

  const spotlightStories = [
    { name: "Arumugam Family", area: "Soodamanipuram, Karaikudi", story: "D Cool replaced our 5-year-old fridge compressor at half the cost of a new fridge. It's running perfectly now!", rating: 5, service: "Refrigerator Repair" },
    { name: "Devi Textiles", area: "Sekkalai Road, Karaikudi", story: "They serviced all 4 of our showroom ACs in a single day. Professional team, clean work, and excellent pricing.", rating: 5, service: "Commercial AC Service" },
    { name: "Pandian Residence", area: "Subramaniyapuram", story: "Emergency call at 9 PM — they came within 90 minutes and fixed our AC that was leaking water. Lifesavers!", rating: 5, service: "Emergency AC Repair" },
  ];

  return (
    <>
      <SEO
        title="Service Gallery — AC Repair & Installation Work by D Cool Karaikudi"
        description="View real photos of AC installation, chemical jet cleaning, gas charging, refrigerator servicing, and washing machine repairs by D Cool Service Center technicians in Karaikudi."
        canonical="/gallery"
        keywords="AC repair gallery Karaikudi, AC installation photos, gas charging Karaikudi, D Cool service photos, appliance repair images Karaikudi"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        title="Service Showcase Gallery"
        subtitle="Real Work, Real Results"
        breadcrumbs={breadcrumbs}
      />

      {/* Stats Banner */}
      <section className="py-10 bg-primary text-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-extrabold text-accent mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Gallery Grid */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Our Portfolio</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 tracking-tight">Real Doorstep Service Projects</h1>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">Every photo represents a real service completed by our certified technicians in Karaikudi and Sivaganga district.</p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap justify-center items-center gap-3 mb-12 bg-neutral-light p-3 rounded-2xl border border-slate-100 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 px-3">
              <FiFilter className="text-accent" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer select-none ${
                  filter === cat ? "bg-accent text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  onClick={() => setSelectedImg(item)}
                  className="group relative rounded-3xl overflow-hidden shadow-sm border border-slate-100/60 aspect-4/3 cursor-pointer"
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="p-3 bg-white/20 backdrop-blur text-white rounded-full self-center mb-auto mt-auto hover:scale-110 transition-transform duration-200">
                      <FiMaximize2 className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-accent block">{item.category}</span>
                      <h3 className="font-extrabold text-white text-base mt-1">{item.title}</h3>
                      <p className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                        <FiMapPin className="text-accent" /> {item.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Before & After Showcase */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Transformation</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Before &amp; After Service Results</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">See the dramatic improvement in appliance condition before and after our professional service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {beforeAfterProjects.map((project, idx) => (
              <motion.div key={idx} custom={idx * 0.1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                <div className="grid grid-cols-2 gap-0.5 bg-slate-200">
                  <div className="relative">
                    <img src={project.before} alt={`Before ${project.title}`} className="w-full aspect-video object-cover" loading="lazy" />
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">BEFORE</span>
                  </div>
                  <div className="relative">
                    <img src={project.after} alt={`After ${project.title}`} className="w-full aspect-video object-cover" loading="lazy" />
                    <span className="absolute top-2 left-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">AFTER</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-extrabold text-primary text-lg mb-1">{project.title}</h3>
                  <p className="text-slate-400 text-xs mb-2 flex items-center gap-1"><FiMapPin className="text-accent w-3 h-3" /> {project.location}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{project.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Spotlight */}
      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Customer Stories</span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Customer Spotlight</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spotlightStories.map((story, idx) => (
              <motion.div key={idx} custom={idx * 0.1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(story.rating)].map((_, i) => (<FiStar key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">"{story.story}"</p>
                <div className="border-t border-slate-200 pt-3">
                  <p className="font-bold text-primary text-sm">{story.name}</p>
                  <p className="text-slate-400 text-xs">{story.area}</p>
                  <span className="inline-block mt-1.5 text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">{story.service}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Upload CTA */}
      <section className="py-14 bg-neutral-light select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-10">
            <FiCamera className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-primary mb-3">Share Your Service Experience</h2>
            <p className="text-slate-500 text-sm mb-6 max-w-lg mx-auto leading-relaxed">
              Had a great experience with D Cool Service? Share your photos and story with us on WhatsApp. We'd love to feature your testimonial!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="accent" onClick={callNow} icon={FiPhoneCall} className="py-3 px-6">Book a Service</Button>
              <Button variant="outline" onClick={() => openWhatsApp("I want to share my D Cool service experience!")} icon={FiMessageSquare} className="py-3 px-6">Share on WhatsApp</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 text-white hover:text-accent p-2 cursor-pointer focus:outline-none bg-white/10 hover:bg-white/25 rounded-full transition-colors"
              aria-label="Close lightbox"
            >
              <FiX className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <img src={selectedImg.image} alt={selectedImg.title} className="max-h-[70vh] object-contain rounded-2xl mb-5 shadow-2xl border border-white/5" />
              <div className="text-center text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-bold">{selectedImg.category}</span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1.5">{selectedImg.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1.5 flex items-center justify-center gap-1 font-semibold">
                  <FiMapPin className="text-accent" /> {selectedImg.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
