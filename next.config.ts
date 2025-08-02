import type { NextConfig } from "next";

const clickUpHostname: string = process.env.CLICKUP_HOSTNAME || "";
const clickUpPathname: string = process.env.CLICKUP_PATHNAME || "";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: clickUpHostname ? [
      {
        protocol: "https",
        hostname: clickUpHostname,
        pathname: clickUpPathname,
        search: "",
      },
    ] : [],
  }
};

export default nextConfig;