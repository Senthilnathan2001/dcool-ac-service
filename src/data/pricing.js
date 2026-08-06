import { 
  FaSnowflake, 
  FaBolt, 
  FaTemperatureLow, 
  FaWrench, 
  FaSyncAlt, 
  FaCar 
} from "react-icons/fa";

export const pricingData = [
  {
    id: "ac-services",
    category: "AC Services",
    icon: FaSnowflake,
    description: "Honest and transparent rates for standard air conditioner installation, relocation, gas refills, and deep jet cleaning.",
    services: [
      {
        title: "AC Fitting",
        price: "₹1,500",
        shortDesc: "Complete wall mounting of indoor and outdoor units including bracket alignment.",
        whatsIncluded: ["Indoor unit mounting", "Outdoor unit alignment", "Standard piping connection", "Basic operational check"],
        notes: "Excludes external bracket stands and extra copper piping."
      },
      {
        title: "AC Fitting with Stand",
        price: "₹1,900",
        shortDesc: "Wall mounting of indoor unit and heavy-duty bracket stand installation for the compressor.",
        whatsIncluded: ["All AC Fitting features", "Heavy-duty outdoor iron stand mounting", "Vibration pad placement"],
        notes: "Stand material cost is included in this service fee."
      },
      {
        title: "AC Remove Change",
        price: "₹800",
        shortDesc: "Safe pump-down of refrigerant gas and safe uninstallation of split/window AC units.",
        whatsIncluded: ["Refrigerant recovery & lock", "Safe indoor unit unmounting", "Outdoor unit dismantling", "Pipe end sealing"],
        notes: "Highly recommended during house relocation to save existing gas."
      },
      {
        title: "AC Gas Charging R-22",
        price: "₹3,350",
        shortDesc: "Complete recharging of R-22 refrigerant gas including leak testing and vacuuming.",
        whatsIncluded: ["Soap bubble leak detection", "Coil repair check", "Moisture vacuuming", "Pure R-22 gas top-up"],
        notes: "Applicable to older AC models using R-22 refrigerant."
      },
      {
        title: "AC Gas Charging R-32, 410",
        price: "₹3,900",
        shortDesc: "Premium gas recharging for modern eco-friendly R-32 and R-410a inverter air conditioners.",
        whatsIncluded: ["Nitrogen leak pressure testing", "Vacuum line purging", "Digital weight scale cylinder gas charging"],
        notes: "R-32 and R-410a must be refilled completely after clearing leaks."
      },
      {
        title: "AC Normal Service",
        price: "₹650",
        shortDesc: "Standard dry/semi-wet cleaning of filters, vents, and indoor blowers.",
        whatsIncluded: ["Air filter dust wash", "Evaporator coil brush clean", "Drain line blockage review", "Air flow checks"],
        notes: "Best suited for regular monthly/seasonal maintenance checks."
      },
      {
        title: "AC Full Water Service",
        price: "₹2,500",
        shortDesc: "Deep jet pump wet washing for both indoor evaporator and outdoor condenser units.",
        whatsIncluded: ["Indoor unit water jacket setup", "High-pressure jet wet wash", "Condenser coil soil flushing", "Drain tray bleach sanitizing"],
        notes: "Restores factory-like cooling currents and removes foul odors."
      },
      {
        title: "AC Indoor Pump Service",
        price: "₹1,500",
        shortDesc: "Specialized dismantling and servicing of the indoor blower motor and condensation water pump.",
        whatsIncluded: ["Blower motor lubrication", "Water drainage pump disassembly", "Pump impeller cleaning", "Operational testing"],
        notes: "Resolves persistent indoor unit water spitting or motor squeals."
      }
    ]
  },
  {
    id: "inverter-ac",
    category: "Inverter AC",
    icon: FaBolt,
    description: "Specialized diagnostics and charging services tailored for high-efficiency variable speed compressor systems.",
    services: [
      {
        title: "Inverter AC Attending & Charging",
        price: "₹650",
        shortDesc: "Inverter system check, error code scanning, and initial refrigerant diagnostic check.",
        whatsIncluded: ["Indoor/outdoor board communication tests", "Voltage input checks", "Refrigerant pressure scans"],
        notes: "Repair or micro-soldering of PCBs will be quoted separately after inspection."
      }
    ]
  },
  {
    id: "fridge-services",
    category: "Refrigerator Services",
    icon: FaTemperatureLow,
    description: "doorstep diagnostic testing, spare parts replacement, and gas refilling for single and double door refrigerators.",
    services: [
      {
        title: "Single Door Gas Charging",
        price: "₹2,500",
        shortDesc: "Complete gas charging and system vacuuming for single door direct cool fridges.",
        whatsIncluded: ["Filter dryer replacement", "Capillary tube checking", "Leak sealing", "Refrigerant gas recharge"],
        notes: "Includes a 30-day warranty on gas pressures."
      },
      {
        title: "Double Door Gas Charging",
        price: "₹2,650",
        shortDesc: "Complete gas recharge, filter dryer replacement, and leak tests for double door frost-free refrigerators.",
        whatsIncluded: ["Nitrogen flushing", "Filter replacement", "Brazing leak spots", "Exact gram gas recharge"],
        notes: "Ensures even cooling across both freezer and cooling trays."
      }
    ]
  },
  {
    id: "washing-machine-services",
    category: "Washing Machine Services",
    icon: FaSyncAlt,
    description: "Deep chemical washing and mechanical servicing to restore optimal drum movement and water flow.",
    services: [
      {
        title: "Chemical Wash Full Service",
        price: "₹1,800",
        shortDesc: "Complete disassembly, tub removal, and chemical scaling wash for fully automatic machines.",
        whatsIncluded: ["Inner/outer tub separation", "Deep scaling chemical scrub", "Bestseller jet spray rinse", "Re-balancing drum test"],
        notes: "Highly recommended once in 2 years to remove dirt, mold, and odor."
      }
    ]
  },
  {
    id: "general-services",
    category: "General Services",
    icon: FaWrench,
    description: "Multi-appliance general checkups, electrical inspections, and lubrication service visits.",
    services: [
      {
        title: "AC/Fridge/Washing Machine Service",
        price: "₹600",
        shortDesc: "Standard maintenance service and multi-point inspection for any single home appliance.",
        whatsIncluded: ["Wiring check", "Motor check", "Filters cleaning", "Detailed condition review"],
        notes: "Covers general labor; does not include spare parts or gas costs."
      }
    ]
  },
  {
    id: "visit-charges",
    category: "Visit Charges",
    icon: FaCar,
    description: "Standard doorstep visitation, travel, and diagnostic inspection charges for Sivaganga district.",
    services: [
      {
        title: "Attending Charge",
        price: "₹300",
        shortDesc: "doorstep visit and comprehensive problem diagnostics by a certified technician.",
        whatsIncluded: ["doorstep travel", "Physical and electrical troubleshooting", "Repair estimation briefing"],
        notes: "Adjusted/waived from final repair bill if you approve the service quote."
      }
    ]
  }
];
