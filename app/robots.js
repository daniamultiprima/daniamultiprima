import { SITE } from "./lib/site";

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

export default function robots() {
  return {
    // /cdn-cgi/ = URL internal Cloudflare (mis. email-protection) yang muncul sebagai 404 di Search Console
    rules: [{ userAgent: "*", allow: "/", disallow: "/cdn-cgi/" }, ...BOT.map((userAgent) => ({ userAgent, allow: "/", disallow: "/cdn-cgi/" }))],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
