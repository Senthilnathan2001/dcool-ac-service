import React from "react";

/**
 * Reusable individual service item within a pricing category.
 * Displays service name and price separated by a modern, responsive dashed divider.
 * 
 * @param {Object} props
 * @param {string} props.title - Name of the service
 * @param {string} props.price - Price of the service
 */
const PricingItem = ({ title, price }) => {
  return (
    <div className="flex justify-between items-baseline group/item py-3 px-2 hover:bg-slate-50/80 rounded-lg transition-colors duration-200">
      {/* Service Title */}
      <span className="text-sm md:text-base font-semibold text-neutral-dark group-hover/item:text-primary transition-colors pr-2">
        {title}
      </span>
      
      {/* Visual dotted connection bridge */}
      <div className="flex-grow border-b border-dashed border-slate-200 mx-2 -translate-y-1 opacity-70 group-hover/item:opacity-100 group-hover/item:border-slate-300 transition-all duration-200" />
      
      {/* Formatted Price Tag */}
      <span className="text-sm md:text-base font-bold text-accent whitespace-nowrap pl-2">
        {price}
      </span>
    </div>
  );
};

export default PricingItem;
