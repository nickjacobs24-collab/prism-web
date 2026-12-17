/** @type {import('next').NextConfig} */
const channels = ["tiktok", "instagram", "linkedin"];

const nextConfig = {
  // Required by PostHog's reverse proxy so /ingest/... API paths are not
  // redirected to a trailing-slash form.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://eu-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/array/:path*", destination: "https://eu-assets.i.posthog.com/array/:path*" },
      { source: "/ingest/:path*", destination: "https://eu.i.posthog.com/:path*" },
    ];
  },
  async redirects() {
    return channels.map((channel) => ({
      source: `/${channel}`,
      destination: `/?utm_source=${channel}&utm_medium=organic_social&utm_campaign=launch`,
      permanent: false,
    }));
  },
};

export default nextConfig;
