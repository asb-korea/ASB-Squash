import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.asbsquash.co.kr"),
  title: "ASB Squash 공식 홈페이지 | 세계 No.1 스쿼시 코트 솔루션",
  description: "ASB Squash 한국 공식 서비스. 1976년부터 이어진 글로벌 기술력으로 GlassCourt, 가변형 벽체, 시스템 코트 등 최첨단 스쿼시 경기장 설계를 제공합니다.",
  keywords: [
    "ASB Squash",
    "squash",
    "스쿼시",
    "스쿼시코트",
    "스쿼시장",
    "스쿼시 코트 시공",
    "스쿼시장 설계",
    "나주스쿼시",
    "마산스쿼시",
    "울산스쿼시",
    "Movable Side Walls",
    "GlassFloor",
    "스포츠 바닥재"
  ],
  openGraph: {
    title: "ASB Squash - 글로벌 No.1 스쿼시 코트 및 경기장 솔루션",
    description: "전 세계 스쿼시 코트의 표준, ASB Squash. 프리미엄 GlassCourt와 시스템 코트의 정점에 서 있는 ASB Squash를 경험하세요.",
    url: "https://www.asbsquash.co.kr",
    siteName: "ASB Squash Courts",
    images: [
      {
        url: "/ASB-1024x1024.png",
        width: 1024,
        height: 1024,
        alt: "ASB Squash Courts Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ASB Squash Courts",
    description: "The world leader in squash court innovation.",
    images: ["/ASB-1024x1024.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  // 네이버 서치어드바이저 사이트 소유 확인 (2026-12-14 대표 계정으로 등록). 지우면 네이버 등록이 풀립니다.
  verification: {
    other: {
      "naver-site-verification": "6a9ef442ef54112c41441befe4f9b01385c89dab",
    },
  },
  // 홈페이지 자신의 대표 주소. 다른 페이지는 각자 자기 주소를 따로 적어야 합니다(안 적으면 홈으로 잘못 알려짐).
  alternates: {
    canonical: "https://www.asbsquash.co.kr/",
  },
  icons: {
    icon: [
      { url: "/icon.png?v=3", type: "image/png" },
      { url: "/favicon.ico?v=3", sizes: "any" }
    ],
    shortcut: "/icon.png?v=3",
    apple: [
      { url: "/apple-icon.png?v=3", sizes: "180x180", type: "image/png" }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth light" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-slate-900 break-keep`}>
        <Navbar />
        <main className="min-h-screen pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "ASB Squash",
              "url": "https://www.asbsquash.co.kr",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://www.asbsquash.co.kr/references?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "ASB Squash",
              "url": "https://www.asbsquash.co.kr",
              "logo": "https://www.asbsquash.co.kr/ASB-1024x1024.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "070-4144-7837",
                "contactType": "customer service",
                "areaServed": "KR",
                "availableLanguage": ["Korean", "English"]
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "511, Yeongdong-daero, Trade Tower 21F",
                "addressLocality": "Gangnam-gu",
                "addressRegion": "Seoul",
                "postalCode": "06141",
                "addressCountry": "KR"
              }
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "홈",
                  "item": "https://www.asbsquash.co.kr"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "제품소개",
                  "item": "https://www.asbsquash.co.kr/products"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "시공실적",
                  "item": "https://www.asbsquash.co.kr/references"
                }
              ]
            }),
          }}
        />
      </body>
    </html>
  );
}
