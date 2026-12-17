/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      // Run every CSS file through Tailwind so its utility classes are generated.
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
