/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // File tracing misses libsql's native binary because it is required dynamically.
  outputFileTracingIncludes: {
    "/*": ["./node_modules/@libsql/*-*/**"],
  },
  async redirects() {
    return [{ source: "/about", destination: "/", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drive.google.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "media.licdn.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
