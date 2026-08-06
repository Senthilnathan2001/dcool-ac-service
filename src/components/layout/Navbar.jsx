import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhoneCall } from "react-icons/fi";
import { navigationLinks } from "../../data/navigation";
import { companyDetails } from "../../data/company";
import { callNow } from "../../utils/helpers";
import clsx from "clsx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll detection for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-300 w-full select-none",
        isScrolled
          ? "bg-primary/95 backdrop-blur-md shadow-md py-3 text-white"
          : "bg-white text-primary border-b border-slate-100 py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group focus:outline-none">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-white font-extrabold shadow-sm group-hover:scale-105 transition-transform">
            D
          </div>
          <div>
            <span className={clsx("font-extrabold text-lg tracking-tight block leading-none", isScrolled ? "text-white" : "text-primary")}>
              {companyDetails.name}
            </span>
            <span className="text-[10px] text-accent font-bold uppercase tracking-widest leading-none">
              Sales & Service
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navigationLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={clsx(
                  "font-semibold text-sm transition-colors py-2 relative",
                  isActive
                    ? "text-accent"
                    : isScrolled
                    ? "text-slate-200 hover:text-white"
                    : "text-primary hover:text-accent"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Call Now Action Button */}
        <div className="hidden lg:block">
          <button
            onClick={callNow}
            className="flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-light text-white font-bold rounded-lg shadow-sm hover:shadow transition-all text-sm cursor-pointer"
          >
            <FiPhoneCall className="animate-bounce" />
            <span>Call Support</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx("lg:hidden p-2 rounded-lg cursor-pointer focus:outline-none", isScrolled ? "text-white" : "text-primary")}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Slide-down Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={clsx(
              "lg:hidden border-t border-slate-100 overflow-hidden",
              isScrolled ? "bg-primary text-white" : "bg-white text-primary"
            )}
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navigationLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={clsx(
                      "font-bold text-base py-3 px-3 rounded-lg transition-colors",
                      isActive
                        ? "bg-accent/10 text-accent"
                        : "hover:bg-slate-50 hover:text-accent"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <button
                onClick={callNow}
                className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-accent text-white font-bold rounded-lg shadow cursor-pointer"
              >
                <FiPhoneCall />
                <span>Call support now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
