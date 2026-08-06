import React from "react";
import { Helmet } from "react-helmet-async";
import { seoConfig } from "./seoConfig";

/**
 * Reusable SEO Helmet Component
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string} [props.description]
 * @param {string} [props.keywords]
 * @param {string} [props.canonical]
 * @param {string} [props.ogImage]
 * @param {boolean} [props.isHomePage=false]
 * @param {Array<{name: string, path: string}>} [props.breadcrumbs]
 */
const SEO = ({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  isHomePage = false,
  breadcrumbs = [],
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

  // Compile JSON-LD schemas
  const schemas = [];

  if (isHomePage) {
    schemas.push(seoConfig.getWebsiteSchema());
    schemas.push(seoConfig.getOrganizationSchema());
    schemas.push(seoConfig.getLocalBusinessSchema());
  } else {
    // Add Organization for other pages as context
    schemas.push(seoConfig.getOrganizationSchema());
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push(seoConfig.getBreadcrumbsSchema(breadcrumbs));
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <link rel="canonical" href={metaCanonical} />

      {/* Open Graph Tags */}
      <meta property="og:type" content={isHomePage ? "website" : "article"} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={metaCanonical} />
      <meta property="og:site_name" content={seoConfig.siteName} />
      <meta property="og:locale" content={seoConfig.locale} />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content={seoConfig.twitterCard} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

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
