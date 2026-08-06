import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { FiPhone, FiMail, FiMapPin, FiCheckCircle, FiLoader, FiAlertTriangle } from "react-icons/fi";
import { companyDetails } from "../../data/company";
import { formatPhone } from "../../utils/helpers";
import { Card } from "../ui/Card";
import Button from "../ui/Button";

const ContactPreview = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setSubmitError("");

    const key = companyDetails.web3formsKey;
    if (!key || key.trim() === "") {
      console.warn("Web3Forms access token not configured. Simulating successful form submit on preview.");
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
        subject: `New Doorstep Booking from ${data.name} (${data.service})`,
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
      console.error("Booking form error:", err);
      setIsLoading(false);
      setSubmitError(err.message || "Something went wrong while sending booking. Please try again or call us.");
    }
  };

  return (
    <section id="booking" className="py-16 md:py-24 bg-neutral-light select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Contact Info Cards */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-accent mb-2">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6 tracking-tight leading-tight">
            Book a Professional Repair Mechanic
          </h2>
          <div className="w-16 h-1 bg-accent rounded-full mb-6"></div>
          <p className="text-sm md:text-base leading-relaxed text-neutral-gray mb-8">
            Fill out the booking form on the right to schedule a doorstep appliance visit, or reach out to us directly through phone call or email.
          </p>

          <div className="space-y-4">
            <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-accent/10 rounded-lg text-accent">
                <FiPhone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-neutral-gray font-semibold">Call or WhatsApp</p>
                <a href={`tel:${companyDetails.phoneRaw}`} className="text-base font-bold text-primary hover:text-accent transition-colors">
                  {formatPhone(companyDetails.phone)}
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-primary/5 rounded-lg text-primary">
                <FiMail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-neutral-gray font-semibold">Email Support</p>
                <a href={`mailto:${companyDetails.email}`} className="text-sm md:text-base font-bold text-primary hover:text-accent transition-colors">
                  {companyDetails.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-500">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-neutral-gray font-semibold">Service Center Location</p>
                <p className="text-sm font-bold text-primary">
                  {companyDetails.address.city}, {companyDetails.address.state}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Fast Doorstep Booking Form */}
        <div className="lg:col-span-7 w-full">
          <Card className="p-6 md:p-8 rounded-3xl border border-slate-100 shadow-md">
            <h3 className="font-bold text-xl text-primary mb-2">Schedule Doorstep Service</h3>
            <p className="text-xs text-neutral-gray mb-6">We will call you back within 15 minutes to confirm booking details.</p>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center py-8 text-success animate-fade-in">
                <FiCheckCircle className="w-16 h-16 mb-4 text-[#25D366]" />
                <h4 className="font-bold text-lg text-primary">Booking Submitted!</h4>
                <p className="text-sm text-neutral-gray mt-1 max-w-sm font-semibold">
                  Thank you. We have received your booking details and will call you shortly to confirm technician arrival.
                </p>
                <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-6 border-slate-200">
                  Book Another Service
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Enter name"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none transition-colors"
                      {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.name.message}</span>}
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="10-digit number"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none transition-colors"
                      {...register("phone", {
                        required: "Phone is required",
                        pattern: { value: /^[6-9]\d{9}$/, message: "Enter valid 10-digit number" }
                      })}
                    />
                    {errors.phone && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.phone.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="example@mail.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none transition-colors"
                      {...register("email", { 
                        required: "Email is required", 
                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }
                      })}
                    />
                    {errors.email && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.email.message}</span>}
                  </div>

                  {/* Service selector */}
                  <div>
                    <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Select Service</label>
                    <select
                      id="service"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none transition-colors appearance-none"
                      {...register("service", { required: "Service is required" })}
                    >
                      <option value="">Choose service...</option>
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

                {/* Location field */}
                <div>
                  <label htmlFor="location" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Location / Address</label>
                  <input
                    id="location"
                    type="text"
                    placeholder="E.g., Soodamanipuram, Karaikudi"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none transition-colors"
                    {...register("location", { required: "Location is required" })}
                  />
                  {errors.location && <span className="text-[10px] text-accent font-bold mt-1 block">{errors.location.message}</span>}
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">How can we help you? (Optional)</label>
                  <textarea
                    id="message"
                    rows="3"
                    placeholder="Describe cooling issues, brand details, etc."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:outline-none transition-colors resize-none"
                    {...register("message")}
                  />
                </div>

                {/* Error Banner */}
                {submitError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <FiAlertTriangle className="w-5 h-5 flex-shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full justify-center flex items-center gap-2"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <FiLoader className="animate-spin w-4 h-4" />
                      <span>Sending Request...</span>
                    </>
                  ) : (
                    <span>Book Technician Now</span>
                  )}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;
