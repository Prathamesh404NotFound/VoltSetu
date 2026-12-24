import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://chargepush.vercel.app";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  noindex?: boolean;
  schema?: object | object[];
  ogType?: "website" | "article" | "profile";
}

/**
 * ChargePush Production SEO Component
 * Ensures clean canonical origin resolution, service-targeted metadata,
 * Open Graph / Twitter metadata, indexability flags, and JSON-LD injection.
 */
export default function SEO({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogImageAlt = "ChargePush EV charging network",
  noindex = false,
  schema,
  ogType = "website",
}: SEOProps) {
  const location = useLocation();

  // Resolve canonical URL safely without query string noise
  let canonicalUrl = `${SITE_URL}${location.pathname}`;
  if (canonical) {
    if (canonical.startsWith("http://") || canonical.startsWith("https://")) {
      canonicalUrl = canonical;
    } else {
      canonicalUrl = `${SITE_URL}${canonical.startsWith("/") ? canonical : `/${canonical}`}`;
    }
  }

  // Resolve social share image URL safely
  let resolvedOgImage = DEFAULT_OG_IMAGE;
  if (ogImage) {
    if (ogImage.startsWith("http://") || ogImage.startsWith("https://")) {
      resolvedOgImage = ogImage;
    } else {
      resolvedOgImage = `${SITE_URL}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;
    }
  }

  const schemas = schema ? (Array.isArray(schema) ? schema : [schema]) : [];

  return (
    <Helmet>
      {/* Primary Metadata */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}
      />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:site_name" content="ChargePush" />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={resolvedOgImage} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedOgImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Structured Data */}
      {schemas.map((entry, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
}
