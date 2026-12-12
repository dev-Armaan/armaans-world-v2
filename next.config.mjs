// Built as a static site (out/) and served by Cloudflare's static assets: no server runs.
// Redirects and the resume's download headers can't live here, so they are in public/_redirects and public/_headers.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
