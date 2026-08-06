import React from "react";
import { Link } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { footerLinks } from "../../data/navigation";
import { companyDetails } from "../../data/company";
import { socialLinks } from "../../data/socialLinks";
import { formatPhone } from "../../utils/helpers";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-8 border-t border-slate-900 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Column 1: Brand Info & Socials */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-white font-extrabold text-lg">
              D
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight block leading-none">
                {companyDetails.name}
              </span>
              <span className="text-[10px] text-accent font-bold uppercase tracking-widest leading-none">
                Sales & Service
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            {companyDetails.description}
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-white transition-colors cursor-pointer ${social.color}`}
                  aria-label={`Visit our ${social.name}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            {footerLinks.quick.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-white transition-colors flex items-center gap-1.5 py-1">
                  <span>•</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Business Hours */}
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-white font-bold text-lg mb-4 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-2.5 items-start">
                <FiMapPin className="text-accent w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{companyDetails.address.fullAddress}</span>
              </li>
              <li>
                <a href={`tel:${companyDetails.phoneRaw}`} className="flex gap-2.5 items-center hover:text-white transition-colors">
                  <FiPhone className="text-accent w-4 h-4 flex-shrink-0" />
                  <span>{formatPhone(companyDetails.phone)}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${companyDetails.email}`} className="flex gap-2.5 items-center hover:text-white transition-colors">
                  <FiMail className="text-accent w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{companyDetails.email}</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm mb-2.5 flex items-center gap-1.5">
              <FiClock className="text-accent" /> Business Hours
            </h3>
            <ul className="text-xs space-y-1 text-slate-400">
              {companyDetails.businessHours.map((h, i) => (
                <li key={i}>
                  <span className="font-medium text-slate-300">{h.days}:</span> {h.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column 4: Google Map Embed */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-accent">
            Our Location
          </h3>
          <div className="w-full h-36 rounded-lg overflow-hidden border border-slate-800 shadow-inner">
            <iframe
              src={companyDetails.location.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${companyDetails.name} Location`}
            ></iframe>
          </div>
          <a
            href={companyDetails.location.googleMapsDirectionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-accent hover:text-accent-light font-bold mt-2 inline-block transition-colors"
          >
            Get Driving Directions →
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 pt-8 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© {currentYear} {companyDetails.name}. All Rights Reserved.</p>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
