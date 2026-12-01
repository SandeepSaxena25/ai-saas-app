import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  /* cacheComponents hata diya gaya hai taaki standard SSR bina R2 ke chale */
};

export default nextConfig;
