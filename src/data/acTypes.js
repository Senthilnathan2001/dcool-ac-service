export const acTypesData = [
  {
    id: "split-ac",
    name: "Split AC",
    tags: ["residential"],
    image: "/images/ac-types/split.png",
    description: "The most popular cooling solution for residential spaces, consisting of a sleek indoor unit and an outdoor compressor.",
    features: [
      "Extremely quiet operation (<22dB)",
      "High energy efficiency ratings",
      "Advanced multi-stage air filtration",
      "Zonal temperature control"
    ],
    bestFor: "Bedrooms, living rooms, and small offices.",
    specs: {
      compressor: "Inverter Rotary",
      refrigerant: "R-32 (Eco-Friendly)",
      coverage: "100 - 300 sq. ft.",
      efficiency: "3 to 5 Star Rating"
    },
    details: "Split ACs are standard in modern apartments. They isolate the loud compressor outside while mounting a thin, elegant cooling unit inside the room. They are simple to install, highly reliable, and provide excellent air quality.",
    diagnosticTips: "Clean filters every 2 weeks. Ensure the outdoor condenser unit is clear of dust and debris to maintain airflow."
  },
  {
    id: "window-ac",
    name: "Window AC",
    tags: ["residential"],
    image: "/images/ac-types/window.png",
    description: "A compact, single-unit system designed to fit into a window sill or wall opening. Durable, efficient, and easy to maintain.",
    features: [
      "All-in-one compact chassis design",
      "Robust cooling with high airflow",
      "Lower upfront purchase cost",
      "Simple installation & relocation"
    ],
    bestFor: "Small to medium rooms with existing window/wall cutouts.",
    specs: {
      compressor: "Fixed Speed Rotary",
      refrigerant: "R-32 or R-22",
      coverage: "80 - 180 sq. ft.",
      efficiency: "2 to 3 Star Rating"
    },
    details: "Window ACs house all cooling components within a single cabinet. Highly durable and budget-friendly, they are perfect for renters or temporary offices where wall mounting splits is not permitted.",
    diagnosticTips: "Inspect window seals for air leaks. Clear the drainage outlet at the rear to prevent water backing up."
  },
  {
    id: "cassette-ac",
    name: "Cassette AC",
    tags: ["commercial"],
    image: "/images/ac-types/cassette.png",
    description: "Ceiling-mounted cooling units designed to deliver powerful, multi-directional airflow while remaining unobtrusive.",
    features: [
      "360-degree uniform air distribution",
      "Saves valuable wall and floor space",
      "Modern, minimalist ceiling aesthetics",
      "Ideal for high-occupancy areas"
    ],
    bestFor: "Large halls, premium offices, restaurants, and showrooms.",
    specs: {
      compressor: "Twin Rotary / Scroll",
      refrigerant: "R-410a / R-32",
      coverage: "300 - 800 sq. ft.",
      efficiency: "High-efficiency commercial grade"
    },
    details: "Cassette units sit flush inside false ceilings, with only the decorative panel visible. Their 4-way blowing grills ensure cold air reaches all corners of a large room uniformly, avoiding cold spots.",
    diagnosticTips: "Regularly service the built-in condensate drain pump to prevent ceiling water stains."
  },
  {
    id: "tower-ac",
    name: "Tower AC",
    tags: ["commercial"],
    image: "/images/ac-types/tower.png",
    description: "Floor-standing tall cooling units that deliver an intense flow of cold air. Perfect for spaces where wall/ceiling mounting is impractical.",
    features: [
      "High-velocity, long-distance air throw",
      "Heavy-duty cooling capacity",
      "Easy relocation within the room",
      "User-friendly front-panel controls"
    ],
    bestFor: "Large commercial spaces, conference rooms, and banquet halls.",
    specs: {
      compressor: "Heavy-duty Scroll",
      refrigerant: "R-410a",
      coverage: "400 - 1000 sq. ft.",
      efficiency: "Standard Commercial"
    },
    details: "Tower ACs are high-capacity, free-standing units. They provide instant, high-velocity airflow and are frequently used in public areas, exhibition rooms, or places with exceptionally high ceilings.",
    diagnosticTips: "Ensure there is at least 3 feet of clear space around the unit for proper suction and delivery."
  },
  {
    id: "ductable-ac",
    name: "Ductable AC",
    tags: ["commercial"],
    image: "/images/ac-types/ductable.png",
    description: "Centralized air distribution systems that use insulated ducts hidden behind the ceiling to cool multiple zones uniformly.",
    features: [
      "Completely hidden installation profiles",
      "Customizable air distribution channels",
      "Silent, decentralized room terminals",
      "Precise volumetric air controls"
    ],
    bestFor: "Large homes, luxury villas, offices, and multi-room suites.",
    specs: {
      compressor: "Variable Scroll",
      refrigerant: "R-410a / R-32",
      coverage: "500 - 1500 sq. ft.",
      efficiency: "Highly efficient centralized"
    },
    details: "Ductable split systems allow cooling to be distributed to multiple rooms using dynamic sheet-metal or canvas duct networks, hidden elegantly within false ceilings.",
    diagnosticTips: "Clean duct grilles annually. Ensure damper controls are calibrated for balanced airflow."
  },
  {
    id: "central-ac",
    name: "Central AC",
    tags: ["commercial"],
    image: "/images/ac-types/central.png",
    description: "High-capacity chilled water or VRF central cooling plants designed for heavy-duty, commercial multi-story properties.",
    features: [
      "Intelligent centralized controls",
      "Variable refrigerant flow (VRF) economy",
      "Extremely long mechanical durability",
      "Integrated fresh air intake ventilation"
    ],
    bestFor: "Commercial complexes, malls, hotels, and large office buildings.",
    specs: {
      compressor: "Centrifugal / Multi-Scroll",
      refrigerant: "R-134a / R-410a",
      coverage: "Whole Building / Industrial",
      efficiency: "Maximum energy management"
    },
    details: "Central HVAC plants cool entire complexes. They utilize sophisticated cooling towers, chillers, and large air handling units (AHUs) to regulate temperature, humidity, and fresh air quality automatically.",
    diagnosticTips: "Verify water chemical treatment levels in the cooling towers to prevent scale buildup."
  },
  {
    id: "inverter-ac",
    name: "Inverter AC",
    tags: ["residential", "eco"],
    image: "/images/ac-types/inverter.png",
    description: "Modern, high-efficiency split units powered by variable-speed compressor technology to reduce power consumption by up to 50%.",
    features: [
      "Variable speed smart compressor",
      "Saves up to 40-50% on electricity bills",
      "Maintains constant set temperature",
      "Silent starting and soft-load operations"
    ],
    bestFor: "Eco-conscious households and heavy daily air conditioner usage.",
    specs: {
      compressor: "BLDC Twin Rotary",
      refrigerant: "R-32",
      coverage: "100 - 300 sq. ft.",
      efficiency: "5-Star ISEER 5.2+"
    },
    details: "Inverter ACs adjust motor speed continuously rather than switching off and on. This saves massive amounts of energy, reduces wear on parts, and prevents sudden temperature swings in the room.",
    diagnosticTips: "Always operate on a voltage stabilizer if grid voltage fluctuates. Clean outdoor coil regularly."
  },
  {
    id: "portable-ac",
    name: "Portable AC",
    tags: ["residential"],
    image: "/images/ac-types/portable.png",
    description: "Mobile cooling units on heavy-duty wheels. Requires only a nearby plug and a window hose outlet to start cooling.",
    features: [
      "100% mobile and ready to roll",
      "No permanent installation required",
      "Built-in dehumidifier function",
      "Instant cooling wherever you need it"
    ],
    bestFor: "Rental apartments, dynamic workspaces, or temporary server rooms.",
    specs: {
      compressor: "Rotary Compact",
      refrigerant: "R-290 (Eco-Friendly)",
      coverage: "80 - 150 sq. ft.",
      efficiency: "Standard Residential"
    },
    details: "Portable ACs are free-standing units that can be moved from room to room. Hot exhaust air is vented through a flexible hose out of a window. Ideal for quick, temporary installations.",
    diagnosticTips: "Empty the condensation tank regularly or connect a continuous drain hose to avoid auto-shutoff."
  },
  {
    id: "vrf-ac",
    name: "VRF/VRV AC",
    tags: ["commercial", "eco"],
    image: "/images/ac-types/ductable.png",
    description: "Advanced multi-split systems connecting multiple indoor units to a single outdoor VRF system, optimizing load cooling.",
    features: [
      "Variable cooling capacity in individual rooms",
      "Connects up to 64 indoor units to one outdoor loop",
      "Extremely high seasonal energy efficiency",
      "Simultaneous heating and cooling"
    ],
    bestFor: "Luxury residences, multi-room offices, hotels, and hospitals.",
    specs: {
      compressor: "All-Inverter Scroll",
      refrigerant: "R-410a",
      coverage: "Custom Zoning / Large areas",
      efficiency: "Maximum VRF/VRV Energy rating"
    },
    details: "Variable Refrigerant Flow (VRF) systems change the flow of refrigerant dynamically to each indoor unit depending on its active cooling load. This provides maximum comfort and helps buildings save up to 40% in energy compared to traditional systems.",
    diagnosticTips: "Check communication wire voltages between indoor and outdoor PCBs to ensure synchronization."
  },
  {
    id: "ceiling-suspended-ac",
    name: "Ceiling Suspended AC",
    tags: ["commercial"],
    image: "/images/ac-types/cassette.png",
    description: "Units mounted directly underneath the ceiling surface. Perfect for rooms without false ceilings or with high vertical space.",
    features: [
      "High airflow throw distance",
      "Does not require false ceiling casing",
      "Sleek and slim body profile",
      "Easy under-ceiling installation"
    ],
    bestFor: "Showrooms, high-ceiling schools, stores, and gyms.",
    specs: {
      compressor: "Rotary Inverter",
      refrigerant: "R-32 / R-410a",
      coverage: "250 - 600 sq. ft.",
      efficiency: "Commercial Star rated"
    },
    details: "Ceiling suspended ACs are mounted directly on the underside of a hard ceiling. They deliver strong horizontal airflow that covers a long distance, making them ideal for long corridors, showrooms, and shops.",
    diagnosticTips: "Regularly clean the bottom inlet filters and inspect ceiling mounting bolts for stability."
  }
];

