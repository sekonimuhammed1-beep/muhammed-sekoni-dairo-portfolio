import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The public site URL is only needed for absolute social-preview links
// (WhatsApp, LinkedIn and others require absolute og:image URLs).
// It defaults to the production deployment. Set SITE_URL to override it
// (for example when you add a custom domain). No variable is required.
const siteUrl = (
  process.env.SITE_URL ||
  "https://muhammed-sekoni-dairo-portfolio.vercel.app"
).replace(/\/$/, "");

const injectSiteUrl = () => ({
  name: "inject-site-url",
  transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", siteUrl),
});

export default defineConfig({
  plugins: [react(), injectSiteUrl()],
  base: "./",
  build: {
    outDir: "dist",
    sourcemap: false,
    target: "es2020",
  },
});
