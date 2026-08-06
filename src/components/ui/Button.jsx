import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

/**
 * Reusable animated button component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'primary' | 'secondary' | 'accent' | 'outline' | 'white'} [props.variant='primary']
 * @param {'button' | 'submit' | 'reset'} [props.type='button']
 * @param {function} [props.onClick]
 * @param {string} [props.className]
 * @param {boolean} [props.disabled=false]
 * @param {React.ComponentType} [props.icon]
 */
const Button = ({
  children,
  variant = "primary",
  type = "button",
  onClick,
  className,
  disabled = false,
  icon: Icon,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const sizeStyles = "px-6 py-3 text-sm md:text-base cursor-pointer select-none";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-light focus:ring-primary shadow-md hover:shadow-lg",
    secondary: "bg-neutral-light text-primary hover:bg-slate-200 focus:ring-slate-300 border border-slate-200",
    accent: "bg-accent text-white hover:bg-accent-light focus:ring-accent shadow-md hover:shadow-lg",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
    white: "bg-white text-primary hover:bg-slate-50 focus:ring-white shadow-md hover:shadow-lg",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        baseStyles,
        sizeStyles,
        variants[variant],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {Icon && <Icon className="ml-2 w-5 h-5" />}
    </motion.button>
  );
};

export default Button;
