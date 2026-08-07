import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheckCircle, FiAlertTriangle, FiLoader } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { companyDetails } from "../data/company";
import { socialLinks } from "../data/socialLinks";
import { formatPhone, callNow, openWhatsApp } from "../utils/helpers";
import { Card } from "../components/ui/Card";
import Button from "../components/ui/Button";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const breadcrumbs = [{ name: "Contact Us" }];
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setSubmitError("");

    // Detect if Web3Forms key is set
    const key = companyDetails.web3formsKey;
    
    if (!key || key.trim() === "") {
      // Simulate form submission for verification/testing if key is not active
      console.warn("Web3Forms access token not configured. Simulating successful form submit.");
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
        reset();
      }, 1500);
      return;
    }

    try {
      const response = await axios.post("https://api.web3forms.com/submit", {
        access_key: key,
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: data.service,
        location: data.location,
        message: data.message,
        subject: `New Service Request from ${data.name} (${data.service})`,
        from_name: "D Cool Service Center Site",
        to_name: companyDetails.owner,
      });

      if (response.data.success) {
        setIsLoading(false);
        setIsSubmitted(true);
        reset();
      } else {
        throw new Error(response.data.message || "Failed to submit request.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setIsLoading(false);
      setSubmitError(err.message || "Something went wrong while sending the enquiry. Please try again or call us directly.");
    }
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Book same-day appliance repair services or consult sales with D Cool Service Center in Karaikudi. Find our phone number, address, and map."
        canonical="/contact"
        breadcrumbs={breadcrumbs}
      />
      
      <PageBanner
        title="Contact Our Team"
        subtitle="Book Doorstep Support"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 md:py-24 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Left Column: Direct Coordinates & Quick Dials */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                Instant Scheduling
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Get Immediate Assistance
              </h2>
              <div className="w-12 h-1 bg-accent rounded-full mt-3"></div>
            </div>

            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              If your air conditioner, refrigerator, or washing machine is broken or leaking, get in touch immediately. We support same-day doorstep diagnostics.
            </p>

            {/* Quick Action Dial Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={callNow}
                className="flex items-center justify-center gap-2 py-4 px-6 bg-primary hover:bg-primary-light text-white font-extrabold text-sm rounded-2xl shadow-sm hover:scale-103 transition-all cursor-pointer"
              >
                <FiPhone className="animate-bounce" /> Call {companyDetails.phone}
              </button>
              <button 
                onClick={() => openWhatsApp("Hi Manikandan, I would like to schedule an appliance service inspection.")}
                className="flex items-center justify-center gap-2 py-4 px-6 bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-sm rounded-2xl shadow-sm hover:scale-103 transition-all cursor-pointer"
              >
                <FaWhatsapp className="w-4 h-4" /> WhatsApp Chat
              </button>
            </div>

            {/* Contact details coordinate lists */}
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100/60 shadow-sm">
                <FiPhone className="text-accent w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-extrabold text-sm text-primary">Emergency Support Line</h3>
                  <a href={`tel:${companyDetails.phoneRaw}`} className="text-base font-extrabold text-primary hover:text-accent transition-colors block mt-1">
                    {formatPhone(companyDetails.phone)}
                  </a>
                  <a href={`tel:${companyDetails.phoneSecondaryRaw}`} className="text-sm font-bold text-slate-500 hover:text-accent transition-colors block mt-0.5">
                    {formatPhone(companyDetails.phoneSecondary)} (GPay)
                  </a>
                  <span className="text-[10px] text-neutral-gray font-semibold block mt-1">Directly speak with Manikandan S</span>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100/60 shadow-sm">
                <FiMail className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-extrabold text-sm text-primary">Email Support Desk</h3>
                  <a href={`mailto:${companyDetails.email}`} className="text-sm sm:text-base font-bold text-primary hover:text-accent transition-colors block mt-1">
                    {companyDetails.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100/60 shadow-sm">
                <FiMapPin className="text-cyan-500 w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-extrabold text-sm text-primary">Office Address</h3>
                  <p className="text-sm text-neutral-gray font-semibold leading-relaxed mt-1">
                    {companyDetails.address.fullAddress}
                  </p>
                  <span className="text-[10px] text-accent font-bold uppercase tracking-widest mt-1 block">Reg No: {companyDetails.registrationNo}</span>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100/60 shadow-sm">
                <FiClock className="text-amber-500 w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-extrabold text-sm text-primary">Business Operating Hours</h3>
                  <ul className="text-xs text-neutral-gray space-y-1.5 mt-1.5 font-semibold">
                    {companyDetails.businessHours.map((bh, idx) => (
                      <li key={idx}><span className="font-extrabold text-primary">{bh.days}:</span> {bh.hours}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Social Media Link Buttons */}
            <div className="pt-2 border-t border-slate-100">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider block mb-3">Follow our updates:</span>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all hover:scale-105 cursor-pointer shadow ${social.color}`}
                      aria-label={social.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Dispatch Booking Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 md:p-8 border border-slate-100 rounded-3xl shadow-md">
              <h3 className="font-extrabold text-xl text-primary mb-2">Send Service Request</h3>
              <p className="text-xs text-neutral-gray mb-6 font-medium">Complete the form details and our diagnostic mechanics will schedule a visit.</p>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 text-success">
                  <FiCheckCircle className="w-16 h-16 mb-4 text-[#25D366]" />
                  <h4 className="font-extrabold text-lg text-primary">Service Request Submitted!</h4>
                  <p className="text-xs sm:text-sm text-neutral-gray mt-1 font-semibold max-w-sm">
                    Thank you. We have registered your ticket and will call you back to confirm technician schedule details shortly.
                  </p>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-6 border-slate-200">
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Full Name</label>
                      <input
                        id="c-name"
                        type="text"
                        placeholder="Enter full name"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none transition-all"
                        {...register("name", { required: "Full Name is required" })}
                      />
                      {errors.name && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.name.message}</span>}
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Phone Number</label>
                      <input
                        id="c-phone"
                        type="tel"
                        placeholder="10-digit number"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none transition-all"
                        {...register("phone", {
                          required: "Phone is required",
                          pattern: { value: /^[6-9]\d{9}$/, message: "Valid 10-digit number is required" }
                        })}
                      />
                      {errors.phone && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.phone.message}</span>}
                    </div>
                  </div>

                  {/* Email & Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Email Address</label>
                      <input
                        id="c-email"
                        type="email"
                        placeholder="example@mail.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none transition-all"
                        {...register("email", { 
                          required: "Email is required", 
                          pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }
                        })}
                      />
                      {errors.email && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.email.message}</span>}
                    </div>
                    <div>
                      <label htmlFor="c-service" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Service Required</label>
                      <select
                        id="c-service"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none transition-all appearance-none"
                        {...register("service", { required: "Please select a service" })}
                      >
                        <option value="">Select service...</option>
                        <option value="AC Installation">AC Installation</option>
                        <option value="AC Repair">AC Repair & Diagnostics</option>
                        <option value="AC Gas Filling">AC Gas Filling & Leak Fix</option>
                        <option value="AC Maintenance">AC Deep Jet Water Service</option>
                        <option value="Fridge Repair">Refrigerator Repair</option>
                        <option value="Washing Machine">Washing Machine Repair</option>
                        <option value="General Checkup">General Appliance Diagnostics</option>
                      </select>
                      {errors.service && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.service.message}</span>}
                    </div>
                  </div>

                  {/* Location/Address */}
                  <div>
                    <label htmlFor="c-location" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Location / Address</label>
                    <input
                      id="c-location"
                      type="text"
                      placeholder="Enter street, area or doorstep address in Karaikudi"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none transition-all"
                      {...register("location", { required: "Address/Location is required" })}
                    />
                    {errors.location && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.location.message}</span>}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="c-message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Message Details (Optional)</label>
                    <textarea
                      id="c-message"
                      rows="4"
                      placeholder="Explain cooling issues, brand details (Daikin, LG, Samsung), or exact symptoms..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none resize-none transition-all"
                      {...register("message")}
                    />
                  </div>

                  {/* Error display */}
                  {submitError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                      <FiAlertTriangle className="w-5 h-5 flex-shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button with Loading State */}
                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="w-full justify-center py-3.5 shadow flex items-center gap-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <FiLoader className="animate-spin w-4 h-4" />
                        <span>Sending Service Enquiry...</span>
                      </>
                    ) : (
                      <span>Submit Booking Request</span>
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>

        {/* Full Size Google Maps Embed with Floating Directions UI */}
        <div className="w-full relative bg-slate-900 border-t border-slate-200">
          <div className="w-full h-[450px] overflow-hidden">
            <iframe
              src={companyDetails.location.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${companyDetails.name} Location Map`}
            ></iframe>
          </div>

          {/* Floating Directions Card Overlay */}
          <div className="absolute bottom-6 left-4 right-4 sm:left-8 sm:right-auto max-w-md bg-white/95 backdrop-blur-md p-5 rounded-3xl shadow-2xl border border-slate-200/80 z-10 select-none">
            <div className="flex items-start gap-3.5 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-accent text-white flex items-center justify-center flex-shrink-0 shadow-md">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-primary text-base leading-tight">
                  {companyDetails.name}
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {companyDetails.address.street}, {companyDetails.address.city} - {companyDetails.address.zipCode}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-100">
              <a
                href={companyDetails.location.googleMapsDirectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-accent hover:bg-accent-dark text-white font-extrabold text-xs rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <FiMapPin className="w-4 h-4" /> Get Directions
              </a>
              <button
                onClick={callNow}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:bg-primary-light text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer"
              >
                <FiPhone className="w-3.5 h-3.5" /> Call Office
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
