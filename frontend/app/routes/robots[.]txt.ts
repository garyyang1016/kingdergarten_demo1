export async function loader() {
  const canonical = "https://kingdergarten.vercel.app";
  const content = `User-agent: *\nAllow: /\nSitemap: ${canonical}/sitemap.xml\n`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
