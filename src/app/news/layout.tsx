import { Metadata } from "next";

export const metadata: Metadata = {
  title: "최신 뉴스 및 정보 | ASB Squash",
  description: "에이에스비스쿼시(asb스쿼시)의 혁신 사례와 전 세계 스쿼시 경기장 시공 분야의 최신 소식을 전해드립니다.",
  alternates: {
    canonical: "https://www.asbsquash.co.kr/news",
  },
  openGraph: {
    title: "최신 뉴스 및 정보 | ASB Squash",
    description: "에이에스비스쿼시(asb스쿼시)의 혁신 사례와 전 세계 스쿼시 경기장 시공 분야의 최신 소식을 전해드립니다.",
    images: ["/ASB-1024x1024.png"],
    url: "https://www.asbsquash.co.kr/news",
  },
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
