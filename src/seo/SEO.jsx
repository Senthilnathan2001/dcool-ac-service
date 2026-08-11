import React from "react";
import { Helmet } from "react-helmet-async";
import { seoConfig } from "./seoConfig";
import { companyDetails } from "../data/company";

/**
 * Reusable SEO Helmet Component with full professional implementation
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string} [props.description]
 * @param {string} [props.keywords]
 * @param {string} [props.canonical]
 * @param {string} [props.ogImage]
 * @param {boolean} [props.isHomePage=false]
 * @param {Array<{name: string, path?: string}>} [props.breadcrumbs]
 * @param {Array<{question: string, answer: string}>} [props.faqs]
 * @param {string} [props.ogType] - "website" | "article" | "profile"
 * @param {string} [props.serviceName] - For service schema
 * @param {string} [props.serviceDesc] - For service schema
 */
const SEO = ({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  isHomePage = false,
  noIndex = false,
  breadcrumbs = [],
  faqs = [],
  ogType,
  serviceName,
  serviceDesc,
}) => {
  const metaTitle = title
    ? `${title} | ${seoConfig.siteName}`
    : seoConfig.defaultTitle;
  const metaDescription = description || seoConfig.defaultDescription;
  const metaKeywords = keywords || seoConfig.defaultKeywords;
  const metaCanonical = canonical
    ? `${seoConfig.siteUrl}${canonical}`
    : seoConfig.siteUrl;
  const metaImage = ogImage || seoConfig.defaultImage;
  const metaOgType = ogType || "website";

  // Compile JSON-LD schemas
  const schemas = [];

  if (isHomePage) {
    schemas.push(seoConfig.getWebsiteSchema());
    schemas.push(seoConfig.getOrganizationSchema());
    schemas.push(seoConfig.getLocalBusinessSchema());
  } else {
    schemas.push(seoConfig.getOrganizationSchema());
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push(seoConfig.getBreadcrumbsSchema(breadcrumbs));
  }

  if (faqs && faqs.length > 0) {
    schemas.push(seoConfig.getFAQSchema(faqs));
  }

  if (serviceName && serviceDesc) {
    schemas.push(seoConfig.getServiceSchema(serviceName, serviceDesc));
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <link rel="canonical" href={metaCanonical} />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large"} />
      <meta name="author" content={companyDetails.name} />

      {/* Geo Meta Tags for Local SEO */}
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Karaikudi, Sivaganga, Tamil Nadu, India" />
      <meta name="geo.position" content={`${companyDetails.location.latitude};${companyDetails.location.longitude}`} />
      <meta name="ICBM" content={`${companyDetails.location.latitude}, ${companyDetails.location.longitude}`} />

      {/* Theme color */}
      <meta name="theme-color" content="#0A2540" />

      {/* Open Graph Tags */}
      <meta property="og:type" content={metaOgType} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${seoConfig.siteName} - AC & Appliance Service`} />
      <meta property="og:url" content={metaCanonical} />
      <meta property="og:site_name" content={seoConfig.siteName} />
      <meta property="og:locale" content={seoConfig.locale} />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content={seoConfig.twitterCard} />
      <meta name="twitter:site" content={seoConfig.twitterSite} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />
      <meta name="twitter:image:alt" content={`${seoConfig.siteName} - AC Service`} />

      {/* Google Structured Data / JSON-LD */}
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
