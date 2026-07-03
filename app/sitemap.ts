import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const routes = [
  "",
  "/products",
  "/factory",
  "/oem-odm",
  "/quality-control",
  "/contact",
  "/zh",
  "/zh/products",
  "/zh/factory",
  "/zh/oem-odm",
  "/zh/quality-control",
  "/zh/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" ? 0.7 : 0.8,
  }));
}
