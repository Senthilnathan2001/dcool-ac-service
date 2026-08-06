import React from "react";
import { FiUsers, FiDollarSign, FiZap, FiCheckCircle } from "react-icons/fi";
import { FeatureCard } from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

const Features = () => {
  const featuresList = [
    {
      title: "Certified Technicians",
      description: "Our staff consists of factory-trained HVAC and appliance repair mechanics with years of hands-on experience troubleshooting complex electrical, PCB, and cooling issues.",
      icon: FiUsers
    },
    {
      title: "Transparent & Upfront Pricing",
      description: "No hidden charges or surprise invoices. We inspect your appliance, identify the root issue, provide an itemized repair cost quote, and only proceed after your approval.",
      icon: FiDollarSign
    },
    {
      title: "Rapid Doorstep Service",
      description: "Same-day doorstep diagnostics across Karaikudi. Our mechanics travel with necessary equipment and common spares to repair your appliance in a single visit.",
      icon: FiZap
    },
    {
      title: "30-Day Service Warranty",
      description: "Your trust is our priority. If the exact same issue arises within 30 days of repair, we will service it again completely free of charge under our peace-of-mind warranty.",
      icon: FiCheckCircle
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Why Choose D Cool Service Center?"
          subtitle="Our Brand Value"
          description="We are committed to delivering premium appliance repair and maintenance services that keep your household and commercial spaces running efficiently."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresList.map((item, idx) => (
            <FeatureCard
              key={idx}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
