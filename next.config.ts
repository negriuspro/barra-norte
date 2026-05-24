import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {};

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,

  // Upload source maps only when SENTRY_AUTH_TOKEN is present (CI/production)
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Suppress build output noise outside CI
  silent: !process.env.CI,

  webpack: {
    // Remove Sentry debug logging in production bundles
    treeshake: { removeDebugLogging: true },
  },
});
