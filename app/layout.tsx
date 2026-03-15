import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI 背景移除工具 - 一键去除图片背景",
  description: "使用 AI 技术快速移除图片背景，支持人像、产品、动物等各类图片，免费在线使用",
  keywords: ["背景移除", "抠图", "AI", "图片处理", "去背景"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
