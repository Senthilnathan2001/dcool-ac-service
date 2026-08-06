import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiMapPin, FiMaximize2, FiFilter } from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState(null);
  const breadcrumbs = [{ name: "Gallery" }];

  const categories = ["All", "AC Installation", "AC Repair", "AC Gas Filling", "Refrigerator", "Washing Machine"];

  const galleryItems = [
    {
      id: 1,
      title: "Split AC Gas Charging (R-32)",
      location: "Sekkalai Road, Karaikudi",
      category: "AC Gas Filling",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Washing Machine Tub Chemical Cleaning",
      location: "Subramaniyapuram, Karaikudi",
      category: "Washing Machine",
      image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Single Door Fridge Gas Charging",
      location: "Devakottai, Karaikudi",
      category: "Refrigerator",
      image: "https://images.unsplash.com/photo-1571175487738-f15b4f66a949?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Inverter AC Condenser Bracket Fitting",
      location: "Kottaiyur, Karaikudi",
      category: "AC Installation",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "Window AC Jet Pump Wet Wash",
      location: "New Town, Karaikudi",
      category: "AC Repair",
      image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "Double Door Defrost Sensor Troubleshooting",
      location: "College Road, Karaikudi",
      category: "Refrigerator",
      image: "https://images.unsplash.com/photo-1571175487738-f15b4f66a949?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      title: "Split AC Compressor Bracket Installation",
      location: "Senjai, Karaikudi",
      category: "AC Installation",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      title: "AC Evaporator Leak Brazing & Repair",
      location: "Alagappapuram, Karaikudi",
      category: "AC Repair",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 9,
      title: "Washing Machine Suspension Damper Fitting",
      location: "Railway Station Area, Karaikudi",
      category: "Washing Machine",
      image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const filteredItems =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <>
      <SEO
        title="Our Gallery"
        description="View photos of doorstep AC installation, chemical jet cleaning, refrigerator servicing, and washing machine repairs completed by D Cool in Karaikudi."
        canonical="/gallery"
        breadcrumbs={breadcrumbs}
      />
      
      <PageBanner
        title="Service Showcase Gallery"
        subtitle="Recent Projects"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filters Bar */}
          <div className="flex flex-wrap justify-center items-center gap-3.5 mb-12 bg-neutral-light p-3 rounded-2xl border border-slate-100 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 px-3">
              <FiFilter className="text-accent" /> Filter Projects:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer select-none ${
                  filter === cat
                    ? "bg-accent text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Premium Grid / Masonry Layout */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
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
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Visual hover indicator overlay */}
                  <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="p-3 bg-white/20 backdrop-blur text-white rounded-full self-center mb-auto mt-auto hover:scale-110 transition-transform duration-200">
                      <FiMaximize2 className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-accent-light block">
                        {item.category}
                      </span>
                      <h3 className="font-extrabold text-white text-base mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-350 mt-1 flex items-center gap-1">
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
              <img
                src={selectedImg.image}
                alt={selectedImg.title}
                className="max-h-[70vh] object-contain rounded-2xl mb-5 shadow-2xl border border-white/5"
              />
              <div className="text-center text-white">
                <span className="text-xs uppercase tracking-widest text-accent font-bold">
                  {selectedImg.category}
                </span>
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
