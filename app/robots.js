export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/dev/", "/student"],
    },
    sitemap: "https://www.uaams.website/sitemap.xml",
  };
}
