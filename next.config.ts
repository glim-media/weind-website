const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/homepage-document" }] };
  },
};
export default nextConfig;
