import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaPhoneAlt, FaArrowUp } from "react-icons/fa";
import { openWhatsApp, callNow, scrollTop } from "../../utils/helpers";


const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div className="fixed z-45 flex flex-col items-end gap-3 select-none pointer-events-none right-4 sm:right-6 bottom-6">
      
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 10 }}
            onClick={scrollTop}
            className="p-3.5 bg-primary text-white rounded-full shadow-lg hover:bg-primary-light transition-colors cursor-pointer pointer-events-auto hover:shadow-xl focus:outline-none"
            aria-label="Scroll to top"
            title="Scroll to Top"
          >
            <FaArrowUp className="w-4.5 h-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => openWhatsApp()}
        className="p-4 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20ba5a] transition-colors cursor-pointer pointer-events-auto hover:shadow-xl focus:outline-none flex items-center justify-center"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-6 h-6" />
      </motion.button>

      {/* Floating Call Button (Mobile Only: Visible < 1024px) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={callNow}
        className="lg:hidden p-4 bg-accent text-white rounded-full shadow-lg hover:bg-accent-light transition-colors cursor-pointer pointer-events-auto hover:shadow-xl focus:outline-none flex items-center justify-center"
        aria-label="Call Support"
        title="Call Support"
      >
        <FaPhoneAlt className="w-5 h-5 animate-pulse" />
      </motion.button>
    </div>
  );
};

export default FloatingButtons;
