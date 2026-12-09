import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ASB Squash 제품 소개 | 혁신적인 스쿼시 코트 라인업",
  description: "쇼글라스코트(GlassCourt)부터 시스템 40/100, 야외 코트까지 ASB Squash의 전 제품 라인업을 확인하세요.",
  alternates: {
    canonical: "https://www.asbsquash.co.kr/products",
  },
  openGraph: {
    title: "ASB Squash 제품 소개",
    description: "ASB Squash 글로벌 표준 코트 라인업",
    url: "https://www.asbsquash.co.kr/products",
    images: ["/ASB-1024x1024.png"],
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
