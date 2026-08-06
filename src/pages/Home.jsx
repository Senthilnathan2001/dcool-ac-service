import React from "react";
import SEO from "../seo/SEO";
import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import AboutPreview from "../components/sections/AboutPreview";
import Process from "../components/sections/Process";
import Stats from "../components/sections/Stats";
import ServicesPreview from "../components/sections/ServicesPreview";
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
      <SEO isHomePage={true} />
      
      {/* Page Sections */}
      <Hero />
      <Features />
      <AboutPreview />
      <Process />
      <Stats />
      <ServicesPreview />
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
