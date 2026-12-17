/** @type {import('next').NextConfig} */
const channels = ["tiktok", "instagram", "linkedin"];

const nextConfig = {
  async redirects() {
    return channels.map((channel) => ({
      source: `/${channel}`,
      destination: `/?utm_source=${channel}&utm_medium=organic_social&utm_campaign=launch`,
      permanent: false,
    }));
  },
};

export default nextConfig;
