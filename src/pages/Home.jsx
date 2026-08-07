import React from "react";
import SEO from "../seo/SEO";
import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import AboutPreview from "../components/sections/AboutPreview";
import Process from "../components/sections/Process";
import Stats from "../components/sections/Stats";
import ServicesPreview from "../components/sections/ServicesPreview";
import ACTypes from "../components/sections/ACTypes";
import Brands from "../components/sections/Brands";
import EmergencyACService from "../components/sections/EmergencyACService";
import GalleryPreview from "../components/sections/GalleryPreview";
import Testimonials from "../components/sections/Testimonials";
import FAQPreview from "../components/sections/FAQPreview";
import ServiceAreas from "../components/sections/ServiceAreas";
import ContactPreview from "../components/sections/ContactPreview";

const Home = () => {
  return (
    <>
      {/* Centralized SEO component supplying Homepage Structured Data schema */}
      <SEO 
        isHomePage={true} 
        title="D Cool Service Center | #1 AC Repair & Service in Karaikudi, Tamil Nadu"
        description="D Cool Service Center — Karaikudi's most trusted doorstep AC repair, installation, gas charging, refrigerator & washing machine service. 10+ years, 3800+ happy customers. Call +91 95002 52225."
        keywords="AC service Karaikudi, AC repair Karaikudi, air conditioner repair Karaikudi, refrigerator repair Karaikudi, washing machine service Karaikudi, D Cool Service Center, home appliance service Karaikudi"
      />
      
      {/* Page Sections */}
      <Hero />
      <Features />
      <AboutPreview />
      <Process />
      <Stats />
      <ServicesPreview />
      <ACTypes />
      <Brands />
      <EmergencyACService />
      <GalleryPreview />
      <Testimonials />
      <FAQPreview />
      <ServiceAreas />
      <ContactPreview />
    </>
  );
};

export default Home;
