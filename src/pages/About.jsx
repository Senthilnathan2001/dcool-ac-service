import React, { useState } from "react";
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
  FiMapPin,
  FiUsers,
  FiStar,
  FiTrendingUp,
  FiZap,
  FiThumbsUp,
  FiCalendar,
  FiTool,
  FiHome,
} from "react-icons/fi";
import SEO from "../seo/SEO";
import PageBanner from "../components/ui/PageBanner";
import { companyDetails } from "../data/company";
import { Card } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { callNow } from "../utils/helpers";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (d = 0) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 0.5 } })
};

const About = () => {
  const breadcrumbs = [{ name: "About Us", path: "/about" }];

  const values = [
    { title: "Service Excellence", desc: "We deliver the highest industry standards of appliance repairs and maintenance on every single service call.", icon: FiAward },
    { title: "Honesty & Integrity", desc: "We diagnose appliance issues accurately, charge transparently, and only replace parts that are genuinely faulty.", icon: FiShield },
    { title: "Customer First", desc: "We schedule repairs around your availability and offer rapid response to minimize household disruption.", icon: FiSmile },
    { title: "Emergency Support", desc: "Our dispatch desk operates 24/7 to handle critical cooling failures and urgent appliance needs in Karaikudi.", icon: FiClock }
  ];

  const trustFactors = [
    { title: "Certified & Skilled Technicians", desc: "Our staff consists of factory-trained HVAC and home appliance mechanics. We undergo regular training on inverter PCB diagnostics and advanced mechanical engineering to keep up with top modern brands." },
    { title: "Rigorous Quality Assurance", desc: "Every repair undergoes a post-fix inspection under electrical load conditions. We run pressure tests for ACs and check heating/cooling currents in fridges to ensure long-term durability." },
    { title: "Customer Satisfaction Commitment", desc: "Your comfort is our metric of success. If you are not 100% satisfied with our service quality, our team will do whatever it takes to make it right under our warranty guidelines." }
  ];

  const teamMembers = [
    {
      name: "Manikandan S",
      role: "Founder & Lead AC Technician",
      specialization: "Inverter AC, VRF Systems & PCB Diagnostics",
      experience: "12+ Years",
      icon: FiStar,
    },
    {
      name: "Senior Technician",
      role: "Refrigeration Specialist",
      specialization: "Refrigerator, Freezer & Cold Room Systems",
      experience: "8+ Years",
      icon: FiTool,
    },
    {
      name: "Field Engineer",
      role: "Washing Machine Expert",
      specialization: "Front Load, Top Load & Semi-Automatic",
      experience: "6+ Years",
      icon: FiTrendingUp,
    },
    {
      name: "Support Technician",
      role: "AC Installation & Gas Charging",
      specialization: "Split AC, Window AC & Cassette Systems",
      experience: "5+ Years",
      icon: FiZap,
    },
  ];

  const timelineEvents = [
    { year: "2016", title: "D Cool Service Founded", desc: "Manikandan S established D Cool Service Center in Soodamanipuram, Karaikudi with a focus on honest, affordable AC repair." },
    { year: "2017", title: "Expanded to Refrigerator Services", desc: "Added dedicated refrigerator and freezer repair services after growing customer demand for multi-appliance support." },
    { year: "2019", title: "Washing Machine Division Launched", desc: "Introduced front-load and top-load washing machine repair services, completing our home appliance portfolio." },
    { year: "2021", title: "Association Membership", desc: `Officially registered with ${companyDetails.associationName} (Reg No: ${companyDetails.registrationNo}).` },
    { year: "2022", title: "Fleet Expansion", desc: "Expanded service fleet to cover all major areas of Karaikudi and neighboring Sivaganga district with rapid response teams." },
    { year: "2024", title: "3,800+ Happy Customers", desc: "Crossed the milestone of serving 3,800+ satisfied households and completed 4,500+ successful appliance repairs." },
    { year: "2026", title: "Online Digital Presence", desc: "Launched dcoolservice.com to provide easy online booking, service information, and transparent pricing to all customers." },
  ];

  const certifications = [
    { title: "Association Registered", detail: `Reg No: ${companyDetails.registrationNo}`, icon: FiCheckCircle, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "10+ Years Experience", detail: "Serving Karaikudi since 2016", icon: FiCalendar, color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "4,500+ Successful Repairs", detail: "Proven track record", icon: FiTool, color: "text-amber-600", bg: "bg-amber-50" },
    { title: "All Major Brand Certified", detail: "Daikin, LG, Samsung & more", icon: FiAward, color: "text-violet-600", bg: "bg-violet-50" },
    { title: "Genuine OEM Parts", detail: "From authorized distributors", icon: FiShield, color: "text-rose-600", bg: "bg-rose-50" },
    { title: "30-Day Service Warranty", detail: "On all repairs performed", icon: FiThumbsUp, color: "text-cyan-600", bg: "bg-cyan-50" },
  ];

  const communityWork = [
    {
      title: "Senior Citizen Priority Service",
      desc: "We offer priority booking and 10% service discount for senior citizens in Karaikudi to ensure comfortable living conditions.",
      icon: FiHeart,
    },
    {
      title: "Free AC Health Check Camps",
      desc: "Periodically, we organize free AC inspection camps in local neighborhoods to help residents identify issues before summer.",
      icon: FiHome,
    },
    {
      title: "Energy Awareness Program",
      desc: "We educate customers on energy-efficient AC settings and eco-friendly refrigerant usage to reduce carbon footprint.",
      icon: FiZap,
    },
  ];

  const awardsData = [
    { rating: "4.9", platform: "Google Reviews", reviews: "320+ Reviews", color: "text-amber-500" },
    { rating: "4.8", platform: "Facebook Rating", reviews: "180+ Reviews", color: "text-blue-500" },
    { rating: "5.0", platform: "Customer Referral Rate", reviews: "92% Recommend Us", color: "text-emerald-500" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <>
      <SEO
        title="About Us — Karaikudi's Trusted AC & Appliance Repair Experts"
        description="Learn about D Cool Service Center — Karaikudi's #1 home appliance service center led by Manikandan S with 10+ years experience, 3800+ happy customers, and certified AC repair services."
        canonical="/about"
        keywords="D Cool Service Center About, AC repair experts Karaikudi, Manikandan S, home appliance service Karaikudi, best AC technician Karaikudi"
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
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
              A Decade of Keeping Karaikudi Cool &amp; Comfortable
            </h1>
            <div className="w-16 h-1 bg-accent rounded-full"></div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              Established in 2016 under the leadership of <strong>{companyDetails.owner}</strong>, <strong>{companyDetails.name}</strong> has grown from a local repair garage to Karaikudi's most trusted home appliance service center. We specialize in providing quick, honest, and high-quality doorstep diagnostic and repair solutions.
            </p>
            <h2 className="text-xl font-bold text-primary flex items-center gap-2 mt-4">
              <FiBookOpen className="text-accent" /> Our Story &amp; Experience
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              Over the past 10 years, we have repaired over 4,500+ home appliances and served 3,800+ happy customers in Karaikudi and neighboring Sivaganga regions. We are officially registered under the <strong>{companyDetails.associationName}</strong> (Reg No: {companyDetails.registrationNo}). Our focus has always been technical precision, absolute billing honesty, and building relationships of trust.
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
                src="/images/about-team.jpg"
                alt="D Cool Service Center technicians ready for doorstep AC repair"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* 2. Mission & Vision Section */}
      <section className="py-16 bg-neutral-light select-none relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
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

          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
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

      {/* 3. Why Customers Trust Us */}
      <section className="py-16 md:py-24 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3.5 py-1 bg-accent/10 rounded-full">
              Trust &amp; Quality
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
                custom={idx * 0.1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-neutral-light border border-slate-100 rounded-3xl p-8 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3.5 mb-4 text-accent font-bold">
                  <FiCheckCircle className="w-5 h-5 flex-shrink-0" />
                  <h3 className="font-extrabold text-lg text-primary">{factor.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-gray leading-relaxed flex-grow">{factor.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Company Values Section */}
      <section className="py-16 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-accent px-3 py-1 bg-accent/10 rounded-full">
              Our Foundations
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Our Core Company Values</h2>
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

      {/* 5. Service Coverage Areas */}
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
            <h2 className="text-3xl font-extrabold text-primary tracking-tight">Wide Coverage Across Karaikudi</h2>
            <div className="w-16 h-1 bg-accent rounded-full"></div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-gray">
              We operate a fleet of mobile diagnostic vans carrying all common tools and OEM replacement spares to cover a wide radius quickly.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-semibold text-primary text-sm">
              {companyDetails.serviceAreas.map((area, idx) => (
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
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-4/3 bg-slate-900 relative">
              <img
                src="/images/ac-installation.jpg"
                alt="AC installation and checkup service in Karaikudi"
                className="w-full h-full object-cover opacity-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">Our Experience</p>
                <p className="text-lg font-extrabold">3,800+ Homes and counting</p>
                <p className="text-xs text-slate-300 mt-1">Servicing Sivaganga district since 2016 with stellar satisfaction metrics.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. NEW: Meet Our Team Section */}
      <section className="py-16 md:py-20 bg-neutral-light select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Our People
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Meet Our Expert Technicians</h2>
            <p className="text-sm text-neutral-gray mt-3 max-w-2xl mx-auto leading-relaxed">
              Our team of factory-trained specialists brings decades of combined experience to every service call, ensuring your appliances are in the best hands.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.1}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center"
                >
                  <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-accent mx-auto mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-extrabold text-primary text-lg mb-1">{member.name}</h3>
                  <p className="text-accent font-bold text-xs uppercase tracking-wider mb-2">{member.role}</p>
                  <p className="text-slate-500 text-xs leading-relaxed mb-3">{member.specialization}</p>
                  <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                    {member.experience} Experience
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. NEW: Certifications & Credentials */}
      <section className="py-16 md:py-20 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Credentials
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Certifications &amp; Achievements</h2>
            <p className="text-sm text-neutral-gray mt-3 max-w-xl mx-auto leading-relaxed">
              Our credentials reflect our commitment to professionalism and quality in every aspect of our service.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.08}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-sm transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${cert.bg}`}>
                    <Icon className={`w-6 h-6 ${cert.color}`} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-primary text-base mb-0.5">{cert.title}</h3>
                    <p className="text-slate-500 text-sm">{cert.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. NEW: Our Journey Timeline */}
      <section className="py-16 md:py-24 bg-neutral-light select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
              Our History
            </span>
            <h2 className="text-3xl font-extrabold text-primary mt-4 tracking-tight">Our Journey: 2016 to 2026</h2>
            <p className="text-sm text-neutral-gray mt-3 max-w-xl mx-auto leading-relaxed">
              From a single technician with a dream to Karaikudi's most trusted service center — here's how we grew.
            </p>
          </div>
          <div className="relative">
            {/* Timeline vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/20 -translate-x-1/2 hidden sm:block" />
            <div className="space-y-8">
              {timelineEvents.map((event, idx) => (
                <motion.div
                  key={idx}
                  custom={idx * 0.1}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`relative flex flex-col sm:flex-row gap-6 items-start ${idx % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                >
                  {/* Year badge */}
                  <div className="sm:w-1/2 flex sm:justify-end">
                    <div className={`${idx % 2 === 0 ? "sm:text-right" : "sm:text-left sm:order-1"} w-full`}>
                      <span className="inline-block font-extrabold text-2xl text-accent bg-accent/10 px-4 py-1.5 rounded-xl mb-2">
                        {event.year}
                      </span>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white shadow-md top-2" />
                  {/* Content */}
                  <div className="sm:w-1/2">
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                      <h3 className="font-extrabold text-primary text-base mb-1">{event.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEW: Community Involvement */}
      <section className="py-16 md:py-20 bg-white select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">
                Community
              </span>
              <h2 className="text-3xl font-extrabold text-primary tracking-tight">
                Giving Back to Karaikudi Community
              </h2>
              <p className="text-sm md:text-base text-neutral-gray leading-relaxed">
                At D Cool Service Center, we believe our success is tied to the community we serve. Beyond our professional services, we actively participate in community welfare initiatives across Karaikudi.
              </p>
              <div className="space-y-4">
                {communityWork.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="w-10 h-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-primary text-sm mb-0.5">{item.title}</h3>
                        <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-4/3 relative">
                <img
                  src="/images/ac-cleaning.jpg"
                  alt="D Cool service team helping the Karaikudi community"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-extrabold text-xl mb-1">Community First</p>
                  <p className="text-sm text-slate-300">Serving over 12 neighborhoods across Karaikudi and Sivaganga</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 10. NEW: Awards & Customer Ratings */}
      <section className="py-16 md:py-20 bg-primary text-white select-none relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,53,0.15),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/20 border border-accent/30 rounded-full">
              Recognition
            </span>
            <h2 className="text-3xl font-extrabold mt-4 tracking-tight">Awards &amp; Customer Recognition</h2>
            <p className="text-slate-300 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
              Our excellence is reflected in the ratings and reviews left by thousands of satisfied customers across digital platforms.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {awardsData.map((award, idx) => (
              <motion.div
                key={idx}
                custom={idx * 0.1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
              >
                <div className={`text-5xl font-extrabold mb-2 ${award.color}`}>{award.rating}</div>
                <div className="text-white font-bold text-lg mb-1">{award.platform}</div>
                <div className="text-slate-400 text-sm">{award.reviews}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {companyDetails.stats.map((stat, idx) => (
              <div key={idx} className="text-center bg-white/5 rounded-2xl p-5 border border-white/10">
                <div className="text-3xl font-extrabold text-accent mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA Section */}
      <section className="py-16 md:py-20 select-none bg-gradient-to-br from-accent to-accent-dark text-white text-center relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-primary/20 blur-2xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
          <span className="p-3 bg-white/10 border border-white/20 text-white font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 flex items-center gap-1.5">
            <FiHeart className="animate-pulse" /> Customer Satisfaction Committed
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to experience professional doorstep repairs?
          </h2>
          <p className="text-sm sm:text-base text-orange-100 mb-8 max-w-xl leading-relaxed">
            Get in touch with Manikandan S today. We allocate local technicians to your neighborhood within minutes.
          </p>
          <Button
            variant="outline"
            onClick={callNow}
            icon={FiPhoneCall}
            className="font-bold py-4 px-8 shadow-lg border-white text-white hover:bg-white hover:text-accent"
          >
            Call Support Center Now
          </Button>
        </div>
      </section>
    </>
  );
};

export default About;
