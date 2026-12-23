/** @type {import('next').NextConfig} */
const nextConfig = {
  // Shudhu Unsplash er photo allow kora, onno kono host na
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
