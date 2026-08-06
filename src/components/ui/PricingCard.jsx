import React from "react";
import { motion } from "framer-motion";
import PricingItem from "./PricingItem";

/**
 * Premium Pricing Card component.
 * Displays a category header with an icon, description, and list of services.
 * Implements modern web layouts: rounded corners, drop shadows, border animations.
 * 
 * @param {Object} props
 * @param {Object} props.categoryData - The category pricing data object
 * @param {string} props.categoryData.category - Name of the category
 * @param {React.ComponentType} props.categoryData.icon - Category icon component
 * @param {string} props.categoryData.description - Short category description
 * @param {Array} props.categoryData.services - List of services in the category
 */
const PricingCard = ({ categoryData }) => {
  const { category, icon: Icon, description, services } = categoryData;

  // Stagger item animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ 
        y: -6, 
        scale: 1.015,
        boxShadow: "0 20px 40px -15px rgba(10, 37, 64, 0.12)",
        borderColor: "rgba(255, 107, 53, 0.3)" // Soft orange tint on hover border
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 flex flex-col h-full relative overflow-hidden transition-colors duration-300"
    >
      {/* Visual Accent top border highlight */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary to-accent" />
      
      {/* Card Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3.5 bg-primary/5 text-accent rounded-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-extrabold text-lg sm:text-xl text-primary tracking-tight">
            {category}
          </h3>
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            {services.length} {services.length === 1 ? "Option" : "Options"} Available
          </span>
        </div>
      </div>

      {/* Description */}
      {description && (
        <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed mb-6">
          {description}
        </p>
      )}

      {/* Decorative Divider */}
      <div className="border-t border-slate-100 mb-4" />

      {/* Services List */}
      <div className="space-y-1.5 flex-grow">
        {services.map((service, index) => (
          <React.Fragment key={index}>
            <PricingItem title={service.title} price={service.price} />
            {index < services.length - 1 && (
              <div className="border-t border-slate-50/50 mx-2" />
            )}
          </React.Fragment>
        ))}
      </div>
    </motion.div>
  );
};

export default PricingCard;
