import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import clsx from "clsx";

/**
 * Standard base card wrapper with premium border-radius and shadows.
 * All cards across the site should inherit this consistent styling.
 */
export const Card = ({ children, className, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 40px -15px rgba(10, 37, 64, 0.12)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={clsx(
        "bg-white rounded-3xl shadow-sm border border-slate-100 p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

/**
 * Card specifically formatted for homepage value propositions (Features / Highlights).
 * Stretched to h-full for perfect row alignment.
 */
export const FeatureCard = ({ title, description, icon: Icon }) => {
  return (
    <Card className="flex flex-col items-start gap-4 h-full">
      <div>
        <div className="p-3 bg-primary/5 rounded-2xl text-accent inline-block mb-3">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="font-extrabold text-lg text-primary mb-2 leading-tight">{title}</h3>
        <p className="text-neutral-gray text-xs sm:text-sm leading-relaxed">{description}</p>
      </div>
    </Card>
  );
};

/**
 * Premium Card design for reviews/testimonials
 */
export const ReviewCard = ({ name, role, content, rating, date }) => {
  return (
    <Card className="flex flex-col justify-between h-full relative overflow-hidden">
      <FaQuoteLeft className="absolute top-6 right-6 text-primary/5 w-8 h-8 pointer-events-none" />
      <div>
        {/* Rating Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={clsx("w-4 h-4", i < rating ? "text-amber-500" : "text-slate-200")}
            />
          ))}
        </div>
        <p className="text-neutral-dark italic text-xs sm:text-sm leading-relaxed mb-6 font-semibold">
          "{content}"
        </p>
      </div>
      <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
        <div>
          <h4 className="font-extrabold text-xs sm:text-sm text-primary">{name}</h4>
          <p className="text-[10px] text-neutral-gray mt-0.5">{role}</p>
        </div>
        <span className="text-[10px] text-neutral-gray">{date}</span>
      </div>
    </Card>
  );
};
