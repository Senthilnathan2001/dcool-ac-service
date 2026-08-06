import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

/**
 * Single Accordion Row Component
 */
const AccordionItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="py-4 border-b border-slate-100 last:border-b-0">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-center text-left font-bold text-primary hover:text-accent transition-colors py-2 cursor-pointer select-none"
      >
        <span className="text-base md:text-lg pr-4">{question}</span>
        <span className="flex-shrink-0 p-1 bg-slate-50 rounded-full text-primary-light">
          {isOpen ? <FiMinus className="w-4 h-4 text-accent" /> : <FiPlus className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-neutral-gray text-sm md:text-base leading-relaxed pt-2">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * Standard Multi-row Accordion List
 */
const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(0); // Default open first item

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 px-6 py-2">
      {items.map((item, idx) => (
        <AccordionItem
          key={item.id || idx}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === idx}
          onToggle={() => handleToggle(idx)}
        />
      ))}
    </div>
  );
};

export default Accordion;
export { AccordionItem };
