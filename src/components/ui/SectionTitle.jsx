import React from "react";
import clsx from "clsx";

/**
 * Standardized Section Title component for styling visual flow
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.description]
 * @param {'left' | 'center' | 'right'} [props.align='center']
 * @param {boolean} [props.light=false]
 */
const SectionTitle = ({
  title,
  subtitle,
  description,
  align = "center",
  light = false,
}) => {
  const alignments = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end",
  };

  return (
    <div className={clsx("flex flex-col max-w-3xl mb-12 md:mb-16", alignments[align])}>
      {subtitle && (
        <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-accent mb-2">
          {subtitle}
        </span>
      )}
      <h2
        className={clsx(
          "text-3xl md:text-4xl font-extrabold tracking-tight mb-4",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      <div className="w-16 h-1 bg-accent rounded-full mb-4"></div>
      {description && (
        <p
          className={clsx(
            "text-sm md:text-base leading-relaxed max-w-2xl",
            light ? "text-slate-300" : "text-neutral-gray"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
