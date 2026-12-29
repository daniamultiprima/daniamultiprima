import { SITE } from "./lib/site";

export const dynamic = "force-static";

// Mesin pencari & asisten AI disebut eksplisit agar jelas boleh merayapi (Google, Bing, ChatGPT, Claude, Gemini, Perplexity)
const BOT = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
];

// /cdn-cgi/ = URL internal Cloudflare (mis. email-protection) yang muncul sebagai 404 di Search Console.
// ?_rsc=    = data prapemuatan (prefetch) Next.js, bukan halaman. Statistik perayapan 22–26 Des 2026: 84% permintaan Googlebot habis di sini.
const TOLAK = ["/cdn-cgi/", "/*?_rsc="];

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: TOLAK }, ...BOT.map((userAgent) => ({ userAgent, allow: "/", disallow: TOLAK }))],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
