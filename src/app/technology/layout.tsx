import { Metadata } from "next";

export const metadata: Metadata = {
  title: "핵심 기술 | ASB Squash - 스쿼시 코트 시공의 세계 표준",
  description: "실리카 샌드 충진 시스템, 전동식 가변 벽체 등 전 세계 스쿼시 코트 시장을 선도하는 ASB만의 독보적인 기술력을 공개합니다.",
  alternates: {
    canonical: "https://www.asbsquash.co.kr/technology",
  },
  openGraph: {
    title: "ASB Squash 핵심 기술",
    description: "스쿼시 코트 엔지니어링의 정수",
    url: "https://www.asbsquash.co.kr/technology",
    images: ["/ASB-1024x1024.png"],
  },
};

export default function TechnologyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
