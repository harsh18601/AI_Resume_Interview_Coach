import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  webpack: (config, { isServer }) => {
    // Force webpack to resolve modules from project root, not parent directories.
    // Without this, webpack walks up and finds C:\Users\Harsh Gupta\package.json
    // and resolves tailwindcss/openai/etc. from the wrong node_modules.
    config.resolve.modules = [
      path.resolve(__dirname, "node_modules"),
      "node_modules",
    ];

    if (isServer) {
      config.externals = [...(config.externals || []), "pdf-parse"];
    }
    return config;
  },
};

export default nextConfig;
