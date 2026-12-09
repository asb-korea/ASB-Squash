import { Metadata } from "next";

export const metadata: Metadata = {
  title: "기업 소개 | ASB Squash - 1976년부터 시작된 혁신의 역사",
  description: "ASB Squash(에이에스비스쿼시)의 기업 역사, 브랜드 철학 및 글로벌 파트너십을 소개합니다.",
  alternates: {
    canonical: "https://www.asbsquash.co.kr/company",
  },
  openGraph: {
    title: "ASB Squash 기업 소개",
    description: "브랜드 철학 및 연혁 소개",
    url: "https://www.asbsquash.co.kr/company",
    images: ["/ASB-1024x1024.png"],
  },
};

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
