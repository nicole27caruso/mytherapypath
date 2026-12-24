import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for deploying to Azure App Service from this npm-workspaces
  // monorepo: this app's dependencies are hoisted to the repo root's
  // node_modules, not apps/therapist-web/node_modules, so a deploy of just
  // this folder would otherwise have no node_modules to run against.
  // "standalone" traces and bundles only the dependencies actually used into
  // a self-contained output, independent of the monorepo's hoisting.
  output: 'standalone',
  devIndicators: {
    position: 'bottom-right',
  },
};

export default nextConfig;
