import React from "react";
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

/**
 * Premium subpage banner with breadcrumbs
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {Array<{name: string, path?: string}>} [props.breadcrumbs=[]]
 */
const PageBanner = ({ title, subtitle, breadcrumbs = [] }) => {
  return (
    <section className="relative bg-primary text-white py-16 md:py-24 overflow-hidden select-none">
      {/* Background radial gradients for cold/warm HVAC representation */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-light via-primary to-primary-dark opacity-95 z-0" />
      
      {/* Dynamic light bubble for glass/neon aesthetic */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/15 blur-3xl z-0" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl z-0" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:32px_32px] z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            {subtitle && (
              <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-accent mb-2 block">
                {subtitle}
              </span>
            )}
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              {title}
            </h1>
          </div>

          {/* Accessible Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs md:text-sm text-slate-300">
            <Link to="/" className="hover:text-white transition-colors py-1">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <FiChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-white transition-colors py-1">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-white font-medium" aria-current="page">
                    {crumb.name}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
