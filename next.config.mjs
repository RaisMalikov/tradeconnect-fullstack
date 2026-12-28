/** @type {import('next').NextConfig} */
const nextConfig = {
  // Update: 'typedRoutes' is now a top-level property, not experimental
  typedRoutes: true,
  
  // This tells Next.js to look only in the current folder for the app
  experimental: {
    // Keep other experimental features here if needed
  },
  
  // This is the key fix for the "multiple lockfiles" warning
  // It ensures the router finds your /app/login, /app/register, etc.
  turbopack: {
    root: "./",
  },
};

export default nextConfig;