import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.jhgases.com.tw";
  return ["", "/about/", "/products/", "/products/n2o/", "/services/", "/partners/", "/news/", "/contact/"].map((p) => ({ url: base + p }));
}
