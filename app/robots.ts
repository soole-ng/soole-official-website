import type { MetadataRoute } from "next";

/**
 * Nothing is blocked here. Journey pages ask not to be listed with their own
 * noindex tag, which only works if they can be read, and WhatsApp has to read
 * them to draw the preview.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.soole.ng/sitemap.xml",
  };
}
