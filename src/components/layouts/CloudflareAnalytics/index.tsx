import Script from "next/script";

const CLOUDFLARE_BEACON_URL =
  "https://static.cloudflareinsights.com/beacon.min.js";
// Public Cloudflare Web Analytics token for courtside.willianjusten.com.br, it ships in the page HTML anyway.
const CLOUDFLARE_ANALYTICS_TOKEN = "9bfd0cab88e542b482bdb30c3b914735";

// Cookieless Cloudflare Web Analytics beacon. Only Vercel production deploys count visits, so previews and local dev stay untracked.
export default function CloudflareAnalytics({
  deployEnv = process.env.VERCEL_ENV,
}) {
  if (deployEnv !== "production") return null;

  return (
    <Script
      src={CLOUDFLARE_BEACON_URL}
      data-cf-beacon={JSON.stringify({ token: CLOUDFLARE_ANALYTICS_TOKEN })}
      strategy="afterInteractive"
    />
  );
}
