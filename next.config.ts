import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Mantém funcionando os links antigos já compartilhados
        source: "/seja-um-benfeitor",
        destination: "https://cristoreidouniverso.dompay.com.br",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
