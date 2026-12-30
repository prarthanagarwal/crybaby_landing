/** @type {import('next').NextConfig} */
const config = {
  images: { formats: ['image/avif', 'image/webp'] },
  redirects: async () => [{ source: '/blog', destination: '/', permanent: true }],
}
export default config
