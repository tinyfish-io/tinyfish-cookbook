import type { NextConfig } from "next";

// Pin the root to this folder, so Next.js doesn't pick up a lockfile above it.
const nextConfig: NextConfig = { turbopack: { root: import.meta.dirname } };

export default nextConfig;
