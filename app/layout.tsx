import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.HSGonAI.com"),
  title: {
    default: "HSGonAI — 방송기술 × AI",
    template: "%s | HSGonAI",
  },
  description:
    "방송기술 전문가 HSG의 브랜딩 사이트. 방송 엔지니어링과 AI 통합 연구를 기록합니다.",
  keywords: ["방송기술", "AI", "방송 엔지니어링", "HSGonAI", "HSG_AI", "방송 AI", "생성AI", "라이브 프로덕션"],
  authors: [{ name: "HSG", url: "https://www.HSGonAI.com" }],
  creator: "HSG",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://www.HSGonAI.com",
    siteName: "HSGonAI",
    title: "HSGonAI — 방송기술 × AI",
    description: "방송이 송출되는 그 순간에, AI를 더합니다.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HSGonAI — 방송기술 × AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HSGonAI — 방송기술 × AI",
    description: "방송이 송출되는 그 순간에, AI를 더합니다.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="bg-ink text-phosphor antialiased">{children}</body>
    </html>
  );
}
