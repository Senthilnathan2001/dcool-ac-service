import React from "react";
import clsx from "clsx";

/**
 * Standard badge component
 * @param {Object} props
 * @param {string} props.text
 * @param {'primary' | 'accent' | 'success' | 'outline'} [props.variant='primary']
 * @param {string} [props.className]
 */
const Badge = ({ text, variant = "primary", className }) => {
  const base = "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider";
  
  const variants = {
    primary: "bg-primary/10 text-primary border border-primary/20",
    accent: "bg-accent/10 text-accent border border-accent/20",
    success: "bg-success/10 text-success border border-success/20",
    outline: "border border-slate-200 text-neutral-gray bg-white",
  };

  return (
    <span className={clsx(base, variants[variant], className)}>
      {text}
    </span>
  );
};

export default Badge;
