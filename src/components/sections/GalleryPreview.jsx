import React from "react";
import { Link } from "react-router-dom";
import { FiEye, FiMapPin } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

const GalleryPreview = () => {
  const previewItems = [
    {
      id: 1,
      title: "Split AC Installation",
      location: "Sekkalai, Karaikudi",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
      tag: "Air Conditioner"
    },
    {
      id: 2,
      title: "Washing Machine Drum Fix",
      location: "Kottaiyur, Karaikudi",
      image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80",
      tag: "Washing Machine"
    },
    {
      id: 3,
      title: "Double Door Fridge Gas Refill",
      location: "Subramaniyapuram, Karaikudi",
      image: "https://images.unsplash.com/photo-1571175487738-f15b4f66a949?auto=format&fit=crop&w=600&q=80",
      tag: "Refrigerator"
    },
    {
      id: 4,
      title: "Inverter AC PCB Troubleshooting",
      location: "Devakottai Road, Karaikudi",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80",
      tag: "Air Conditioner"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Recent Doorstep Deliveries & Repairs"
          subtitle="Our Work Showcase"
          description="Take a look at some of our actual service tasks completed by D Cool technicians on-site in the Karaikudi region."
        />

        {/* 4-column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {previewItems.map((item) => (
            <div 
              key={item.id} 
              className="relative group rounded-xl overflow-hidden shadow-sm border border-slate-100 aspect-4/3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10 text-white">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-accent mb-1">
                  {item.tag}
                </span>
                <h3 className="font-bold text-base leading-snug mb-2">
                  {item.title}
                </h3>
                <span className="flex items-center gap-1 text-xs text-slate-300">
                  <FiMapPin className="text-accent flex-shrink-0" />
                  {item.location}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/gallery">
            <Button variant="outline" icon={FiEye}>
              View All Recent Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
