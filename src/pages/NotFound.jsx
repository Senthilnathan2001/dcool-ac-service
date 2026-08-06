import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiPhoneCall } from "react-icons/fi";
import SEO from "../seo/SEO";
import Button from "../components/ui/Button";
import { callNow } from "../utils/helpers";

const NotFound = () => {
  return (
    <>
      <SEO title="Page Not Found" canonical="/404" />
      <section className="relative min-h-[75vh] flex items-center justify-center bg-primary text-white overflow-hidden py-16 select-none">
        
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light via-primary to-primary-dark opacity-95 z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/10 blur-3xl z-0" />

        <div className="relative z-10 max-w-md mx-auto text-center px-4">
          <span className="text-accent text-8xl font-black block tracking-widest animate-pulse">404</span>
          <h1 className="text-2xl md:text-3xl font-extrabold mt-4 mb-2">Page Not Found</h1>
          <p className="text-sm text-slate-300 mb-8 leading-relaxed">
            Oops! The link you followed might be broken or the page has been moved. Use the options below to navigate back safely.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/" className="w-full sm:w-auto">
              <Button variant="accent" icon={FiHome} className="w-full justify-center">
                Back to Home
              </Button>
            </Link>
            <Button variant="outline" onClick={callNow} icon={FiPhoneCall} className="border-white text-white hover:bg-white hover:text-primary w-full justify-center">
              Call Support
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
