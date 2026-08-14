import { Metadata } from "next";
import { siteConfig } from "@/config/siteConfig";

interface GenerateMetadataProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function constructSEO({
  title,
  description,
  path = "",
  image = "/images/home/bn1.jpg",
}: GenerateMetadataProps): Metadata {
  const url = `${siteConfig.domain}${path}`;
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description: description,
    metadataBase: new URL(siteConfig.domain),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: description,
      url: url,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
