import type { MetadataRoute } from "next";

const privatePaths = [
  "/admin",
  "/admin/*",
  "/settings",
  "/settings/*",
  "/api/*",
  "/messages",
  "/messages/*",
  "/notifications",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*",

          // Google Search
          "Googlebot",
          "Googlebot-Image",
          "Googlebot-News",
          "Googlebot-Video",
          "GoogleOther",
          "Google-InspectionTool",
          "Storebot-Google",

          // Google AdSense / Ads (AdsBot ignores "*", so list it explicitly)
          "Mediapartners-Google",
          "AdsBot-Google",
          "AdsBot-Google-Mobile",
          "AdsBot-Google-Mobile-Apps",

          // Google AI
          "Google-Extended",

          // Other search / AI bots
          "Bingbot",
          "DuckDuckBot",
          "Applebot",
          "Applebot-Extended",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "PerplexityBot",
        ],
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: "https://techengi.in/sitemap.xml",
  };
}
