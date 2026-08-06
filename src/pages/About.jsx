import React from "react";
import { motion } from "framer-motion";
import { 
  FiAward, 
  FiShield, 
  FiSmile, 
  FiClock, 
  FiBookOpen, 
  FiTarget, 
  FiEye, 
  FiCheckCircle, 
  FiHeart, 
  FiPhoneCall, 
  FiMapPin 
} from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { companyDetails } from "../data/company";
import { Card } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { callNow } from "../utils/helpers";

const About = () => {
  const breadcrumbs = [{ name: "About Us" }];

  const values = [
    {
      title: "Service Excellence",
      desc: "We deliver the highest industry standards of appliance repairs and maintenance on every single service call.",
      icon: FiAward
    },
    {
      title: "Honesty & Integrity",
      desc: "We diagnose appliance issues accurately, charge transparently, and only replace parts that are genuinely faulty.",
      icon: FiShield
    },
    {
      title: "Customer First",
      desc: "We schedule repairs around your availability and offer rapid response to minimize household disruption.",
      icon: FiSmile
    },
    {
      title: "Emergency Support",
      desc: "Our dispatch desk operates 24/7 to handle critical cooling failures and urgent appliance needs in Karaikudi.",
      icon: FiClock
    }
  ];

  const trustFactors = [
    {
      title: "Certified & Skilled Technicians",
      desc: "Our staff consists of factory-trained HVAC and home appliance mechanics. We undergo regular training on inverter PCB diagnostics and advanced mechanical engineering to keep up with top modern brands."
    },
    {
      title: "Rigorous Quality Assurance",
      desc: "Every repair undergoes a post-fix inspection under electrical load conditions. We run pressure tests for ACs and check heating/cooling currents in fridges to ensure long-term durability."
    },
    {
      title: "Customer Satisfaction Commitment",
      desc: "Your comfort is our metric of success. If you are not 100% satisfied with our service quality, our team will do whatever it takes to make it right under our warranty guidelines."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <>
      <SEO
        title="About Us"
        description="Learn more about D Cool Service Center, Karaikudi's trusted provider of AC installation, refrigerator repair, and washing machine services."
        canonical="/about"
        breadcrumbs={breadcrumbs}
      />
      
      <PageBanner
        title="About Our Service Center"
        subtitle="D Cool Service Center"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Company Introduction & Story Section */}
      <section className="py-16 md:py-24 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Company Introduction
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              A Decade of Keeping Karaikudi Cool & Comfortable
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full"></div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              Established in 2016 under the leadership of <strong>{companyDetails.owner}</strong>, <strong>{companyDetails.name}</strong> has grown from a local repair garage to Karaikudi's most trusted home appliance service center. We specialize in providing quick, honest, and high-quality doorstep diagnostic and repair solutions.
            </p>
            
            <h3 className="text-xl font-bold text-primary flex items-center gap-2 mt-4">
              <FiBookOpen className="text-accent" /> Our Story & Experience
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              Over the past 10 years, we have repaired over 4,500+ home appliances and served 3,800+ happy customers in Karaikudi and neighboring Sivaganga regions. We are officially registered and operate under the guidelines of the <strong>{companyDetails.associationName}</strong> (Reg No: {companyDetails.registrationNo}). Our focus has always been on technical precision, absolute billing honesty, and building relationships of trust with the community.
            </p>
            
            <div className="border-l-4 border-accent pl-4 italic text-sm md:text-base text-neutral-dark font-medium bg-slate-50 py-3 rounded-r-lg">
              "Your happiness is our success. We don't just repair appliances; we restore daily convenience and safety back to your home."
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-4/3 lg:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
                alt="Engineers checking appliance electronics board"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Visual ambient rings */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* 2. Mission & Vision Section */}
      <section className="py-16 bg-neutral-light select-none relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          
          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex gap-5 items-start"
          >
            <div className="p-4 bg-blue-500/10 text-blue-600 rounded-2xl flex-shrink-0">
              <FiTarget className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-primary mb-3">Our Mission</h3>
              <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
                To deliver the most reliable, swift, and cost-effective home appliance repair services in Karaikudi. We aim to take the stress out of appliance breakdowns by delivering honest diagnostics and high-precision repairs directly to our customers' doorsteps.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex gap-5 items-start"
          >
            <div className="p-4 bg-pink-500/10 text-pink-600 rounded-2xl flex-shrink-0">
              <FiEye className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-primary mb-3">Our Vision</h3>
              <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
                To set the benchmark for technical expertise and customer satisfaction in Sivaganga district. We strive to lead the transition to high-efficiency appliance maintenance, helping households lower their power consumption while promoting eco-friendly refrigeration standards.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Why Customers Trust Us & Quality Assurance Section */}
      <section className="py-16 md:py-24 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3.5 py-1 bg-accent/10 rounded-full">
              Trust & Quality
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mt-4 tracking-tight">
              Why Customers Trust D Cool Service Center
            </h2>
            <p className="text-sm text-neutral-gray mt-3 leading-relaxed">
              We hold ourselves to strict quality measures to ensure every customer receives premium repair solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {trustFactors.map((factor, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-neutral-light border border-slate-100 rounded-3xl p-8 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3.5 mb-4 text-accent font-bold">
                  <FiCheckCircle className="w-5 h-5 flex-shrink-0" />
                  <h3 className="font-extrabold text-lg text-primary">{factor.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed flex-grow">
                  {factor.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Company Values Section */}
      <section className="py-16 bg-neutral-light select-none relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent px-3 py-1 bg-accent/10 rounded-full">
              Our Foundations
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">
              Our Core Company Values
            </h2>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div key={idx} variants={itemVariants}>
                  <Card className="flex flex-col items-center text-center p-8 bg-white h-full hover:shadow-lg transition-shadow">
                    <div className="p-4 bg-primary/5 rounded-2xl text-accent mb-5">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <h3 className="font-extrabold text-lg text-primary mb-2">{val.title}</h3>
                    <p className="text-neutral-gray text-xs md:text-sm leading-relaxed">{val.desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 5. Service Coverage Areas & Emergency Support Details */}
      <section className="py-16 md:py-24 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Service Areas
            </span>
            <h2 className="text-3xl font-extrabold text-primary tracking-tight">
              Wide Coverage Across Karaikudi
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full"></div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              We operate a fleet of mobile diagnostic vans. This allows us to cover a wide radius of locations quickly, carrying all common tools and OEM replacement spares.
            </p>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-semibold text-primary text-sm">
              {companyDetails.serviceAreas.slice(0, 8).map((area, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <FiMapPin className="text-accent flex-shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex gap-4 mt-6">
              <div className="p-2 bg-amber-100 text-amber-700 rounded-xl flex-shrink-0 h-10 w-10 flex items-center justify-center">
                <FiClock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-amber-900 text-sm sm:text-base">24/7 Emergency AC Standby</h4>
                <p className="text-xs sm:text-sm text-amber-800 leading-relaxed mt-0.5 font-medium">
                  We run emergency support for AC breakdowns, power issues, or massive leaks. Just dial our hotline for fast dispatch.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-4/3 lg:aspect-square bg-slate-900 relative">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=800&q=80"
                alt="AC installation and checkup service"
                className="w-full h-full object-cover opacity-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              
              {/* Overlay Statistics card inside image */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">Our Experience</p>
                <p className="text-lg font-extrabold">3,800+ Homes and counting</p>
                <p className="text-xs text-slate-300 mt-1">Servicing Sivaganga district since 2016 with stellar satisfaction metrics.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 6. Call-to-Action Section */}
      <section className="py-16 md:py-20 select-none bg-gradient-to-br from-primary to-primary-light text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80')` }} />
        <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-accent/25 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
          <span className="p-3 bg-white/10 border border-white/20 text-accent font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 flex items-center gap-1.5">
            <FiHeart className="animate-pulse" /> Customer Satisfaction Committed
          </span>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to experience professional doorstep repairs?
          </h2>
          
          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-xl leading-relaxed">
            Get in touch with Manikandan S today. We allocate local technicians to your neighborhood within minutes.
          </p>

          <Button 
            variant="accent" 
            onClick={callNow} 
            icon={FiPhoneCall}
            className="font-bold py-4 px-8 shadow-lg shadow-accent/20 hover:shadow-accent/40"
          >
            Call Support Center Now
          </Button>
        </div>
      </section>
    </>
  );
};

export default About;
