import type { MetadataRoute } from "next";
import { POLICIES } from "@/components/policy/policy-links";

/** The pages Google should know about. Journey and tracking links are private to whoever has them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/riders",
    "/drivers",
    "/organizations",
    "/about-us",
    "/contact-us",
    "/faq",
    "/policy",
    ...POLICIES.map((policy) => `/policy/${policy.slug}`),
  ];
  return pages.map((page) => ({ url: `https://www.soole.ng${page}` }));
}
