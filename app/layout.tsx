import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import { ContentProvider } from "@/lib/content";

export const metadata: Metadata = {
  title: "電子氣體・特殊氣體・電子化學品｜京和科技股份有限公司",
  description: "京和科技提供電子級特殊氣體、混合氣體、特殊化學品與特氣系統建置服務。",
  openGraph: {
    title: "電子氣體・特殊氣體・電子化學品｜京和科技股份有限公司",
    description: "京和科技提供電子級特殊氣體、混合氣體、特殊化學品與特氣系統建置服務。",
    type: "website",
    images: ["/img/banner-molecules.jpg"],
  },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant"><body><ContentProvider>{children}</ContentProvider></body></html>
  );
}
