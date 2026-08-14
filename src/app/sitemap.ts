import { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { servicesData } from "@/data/services";
import { locationsData } from "@/data/locations";
import { blogsData } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;

  // Static routes
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/locations",
    "/gallery",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic Service routes
  const serviceRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Dynamic Location routes
  const locationRoutes = locationsData.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Dynamic Service + Location SEO routes
  const serviceLocationRoutes: MetadataRoute.Sitemap = [];
  for (const s of servicesData) {
    for (const l of locationsData) {
      serviceLocationRoutes.push({
        url: `${baseUrl}/services/${s.slug}/${l.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      });
    }
  }

  // Dynamic Blog routes
  const blogRoutes = blogsData.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...serviceLocationRoutes,
    ...blogRoutes,
  ];
}
