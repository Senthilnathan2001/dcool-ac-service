import { companyDetails } from "../data/company";

export const seoConfig = {
  siteUrl: companyDetails.website,
  defaultTitle: `${companyDetails.name} | AC, Refrigerator & Washing Machine Sales & Service`,
  defaultDescription: companyDetails.description,
  defaultKeywords: companyDetails.keywords.join(", "),
  defaultImage: `${companyDetails.website}/images/og-banner.jpg`,
  locale: "en_IN",
  siteName: companyDetails.name,
  twitterCard: "summary_large_image",

  // Local Business Schema Generator
  getLocalBusinessSchema: () => ({
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness", // Specific type representing appliance repair/HVAC
    "name": companyDetails.name,
    "image": `${companyDetails.website}/images/hero-bg.jpg`,
    "@id": `${companyDetails.website}/#localbusiness`,
    "url": companyDetails.website,
    "telephone": companyDetails.phoneRaw,
    "priceRange": "$$",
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
      {
        "@type": "AdministrativeArea",
        "name": "Karaikudi"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Sivaganga"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Kottaiyur"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Devakottai"
      }
    ]
  }),

  // Organization Schema Generator
  getOrganizationSchema: () => ({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": companyDetails.name,
    "url": companyDetails.website,
    "logo": companyDetails.logo,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": companyDetails.phoneRaw,
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Tamil"]
    }
  }),

  // WebSite Schema Generator
  getWebsiteSchema: () => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": companyDetails.name,
    "url": companyDetails.website,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${companyDetails.website}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  }),

  // Breadcrumb Schema Generator
  getBreadcrumbsSchema: (items = []) => {
    const breadcrumbList = items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${companyDetails.website}${item.path}`
    }));

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbList
    };
  }
};
