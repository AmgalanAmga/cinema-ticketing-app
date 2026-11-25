import type { NextConfig } from "next";
const nextConfig: NextConfig = {
 async redirects() {
   return [{ source: "/ticket/:ticketId/details", destination: "/ticket/:ticketId?qr=1", permanent: true }];
 },
 images:{remotePatterns:[{protocol:"https",hostname:"image.tmdb.org"}]},
 turbopack:{rules:{"*.css":{loaders:["@tailwindcss/turbopack"],as:"*.css"}}},
};
export default nextConfig;
