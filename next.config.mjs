// Server er address .env theke ashe. Local e default 5000 (server er PORT)
const apiUrl = process.env.API_URL ?? "http://localhost:5000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Browser shob /api request client er nijer domain e pathay, Next ota Express e pathiye dey.
  // Tai cookie first-party thake ar CORS lage na
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiUrl}/api/:path*` }];
  },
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
