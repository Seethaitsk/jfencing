import React from "react";

interface SEOJsonLdProps {
  type?: "Organization" | "LocalBusiness" | "Service" | "BreadcrumbList" | "Article" | "FAQPage";
  data: Record<string, any>;
}

export default function SEOJsonLd({ type = "Organization", data }: SEOJsonLdProps) {
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": type,
    ...data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
    />
  );
}
