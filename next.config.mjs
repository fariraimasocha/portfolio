const www = [{ type: 'host', value: 'www.fariraimasocha.co.zw' }]

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The root needs its own rule: OpenNext leaves an empty :path* unexpanded.
      { source: '/', has: www, destination: 'https://fariraimasocha.co.zw', permanent: true },
      {
        source: '/:path+',
        has: www,
        destination: 'https://fariraimasocha.co.zw/:path+',
        permanent: true
      }
    ]
  }
}

export default nextConfig
