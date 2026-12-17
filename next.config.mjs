/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // next/image only loads remote images from addresses we allow here.
    remotePatterns: [new URL("https://cdn.dummyjson.com/product-images/**")],
  },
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
