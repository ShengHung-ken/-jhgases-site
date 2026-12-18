/** @type {import('next').NextConfig} */
// GitHub Pages 專案站（*.github.io/<repo>）需在 workflow 設定 NEXT_PUBLIC_BASE_PATH=/<repo>；
// 綁自訂網域 www.jhgases.com.tw 後改為空字串即可（比照鈦鼎官網：output export + trailingSlash）。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};
export default nextConfig;
