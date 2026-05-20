import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "모인 서비스 이해 퀴즈",
  description: "신규 입사자를 위한 모인(MA/MBP/Platform) 서비스 이해도 체크 퀴즈",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-[#f7f7f8] antialiased">{children}</body>
    </html>
  );
}
