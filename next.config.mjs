/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Fotos de banco de imagem gratuito (Unsplash, licença livre para uso
    // comercial) usadas na home e nas páginas de tipo de consórcio — sem
    // isso o next/image bloqueia a otimização de imagem de domínio externo.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
export default nextConfig;
