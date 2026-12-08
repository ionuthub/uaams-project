export default function sitemap() {
  const base = "https://www.uaams.website";
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/privacy`, lastModified: new Date() },
    { url: `${base}/login`, lastModified: new Date() },
    { url: `${base}/register`, lastModified: new Date() },
  ];
}
