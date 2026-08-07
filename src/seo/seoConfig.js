import { companyDetails } from "../data/company";

export const seoConfig = {
  siteUrl: companyDetails.website,
  defaultTitle: `D Cool Service Center | #1 AC Repair & Service in Karaikudi, Tamil Nadu`,
  defaultDescription: companyDetails.description,
  defaultKeywords: companyDetails.keywords.join(", "),
  defaultImage: `${companyDetails.website}/images/og-banner.jpg`,
  locale: "en_IN",
  siteName: companyDetails.name,
  twitterCard: "summary_large_image",
  twitterSite: "@dcoolservice",

  // Local Business Schema Generator
  getLocalBusinessSchema: () => ({
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "name": companyDetails.name,
    "image": [
      `${companyDetails.website}/images/hero-bg.jpg`,
      `${companyDetails.website}/images/ac-installation.jpg`,
      `${companyDetails.website}/images/ac-gas-charging.jpg`
    ],
    "@id": `${companyDetails.website}/#localbusiness`,
    "url": companyDetails.website,
    "telephone": companyDetails.phoneRaw,
    "telephone2": companyDetails.phoneSecondaryRaw,
    "email": companyDetails.email,
    "priceRange": "₹₹",
    "description": companyDetails.description,
    "currenciesAccepted": "INR",
    "paymentAccepted": "Cash, UPI, Bank Transfer",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": companyDetails.address.street,
      "addressLocality": companyDetails.address.city,
      "addressRegion": companyDetails.address.state,
      "postalCode": companyDetails.address.zipCode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": companyDetails.location.latitude,
      "longitude": companyDetails.location.longitude
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "09:00",
        "closes": "14:00"
      }
    ],
    "sameAs": [
      companyDetails.socialLinks.facebook,
      companyDetails.socialLinks.instagram,
      companyDetails.socialLinks.youtube
    ],
    "areaServed": [
      { "@type": "City", "name": "Karaikudi" },
      { "@type": "City", "name": "Sivaganga" },
      { "@type": "City", "name": "Kottaiyur" },
      { "@type": "City", "name": "Devakottai" },
      { "@type": "City", "name": "Pallathur" },
      { "@type": "City", "name": "Sekkalai" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AC & Home Appliance Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AC Installation Service" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AC Repair Service" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AC Gas Charging" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Refrigerator Repair" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Washing Machine Repair" } }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "3800",
      "bestRating": "5",
      "worstRating": "1"
    }
  }),

  // Organization Schema Generator
  getOrganizationSchema: () => ({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": companyDetails.name,
    "url": companyDetails.website,
    "logo": {
      "@type": "ImageObject",
      "url": companyDetails.logo,
      "width": 220,
      "height": 60
    },
    "foundingDate": "2016",
    "founder": {
      "@type": "Person",
      "name": companyDetails.owner
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": companyDetails.phoneRaw,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Tamil"],
        "contactOption": "TollFree",
        "hoursAvailable": "Mo-Sa 09:00-20:00"
      },
      {
        "@type": "ContactPoint",
        "telephone": companyDetails.phoneSecondaryRaw,
        "contactType": "emergency",
        "areaServed": "IN",
        "availableLanguage": ["Tamil", "English"],
        "contactOption": "TollFree"
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": companyDetails.address.street,
      "addressLocality": companyDetails.address.city,
      "addressRegion": companyDetails.address.state,
      "postalCode": companyDetails.address.zipCode,
      "addressCountry": "IN"
    }
  }),

  // WebSite Schema Generator
  getWebsiteSchema: () => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": companyDetails.name,
    "url": companyDetails.website,
    "description": companyDetails.description,
    "inLanguage": "en-IN",
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${companyDetails.website}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  }),

  // Breadcrumb Schema Generator
  getBreadcrumbsSchema: (items = []) => {
    const breadcrumbList = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": companyDetails.website
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 2,
        "name": item.name,
        "item": item.path ? `${companyDetails.website}${item.path}` : companyDetails.website
      }))
    ];

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbList
    };
  },

  // FAQ Page Schema Generator
  getFAQSchema: (faqs = []) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.slice(0, 20).map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }),

  // Service Schema Generator
  getServiceSchema: (serviceName, description, price) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": description,
    "provider": {
      "@type": "LocalBusiness",
      "name": companyDetails.name,
      "telephone": companyDetails.phoneRaw,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Karaikudi",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": "Karaikudi"
    },
    "offers": {
      "@type": "Offer",
      "price": price || "Enquire",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock"
    }
  })
};
