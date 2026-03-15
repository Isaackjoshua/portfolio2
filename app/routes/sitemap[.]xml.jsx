const paths = [
  '/',
  '/contact',
  '/projects/tuberculosis-detection-cnn',
  '/projects/cvd-risk-prediction',
  '/projects/mobile-money-escrow',
];

export async function loader({ request }) {
  const { origin } = new URL(request.url);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    path => `  <url>
    <loc>${origin}${path}</loc>
    <changefreq>monthly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
