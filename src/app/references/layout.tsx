import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ASB Squash 시공 실적 | 국내외 주요 프로젝트",
  description: "대한민국 국가대표 선수촌부터 전 세계 70개국 이상의 국제 대회 공식 코트까지, ASB Squash의 압도적인 시공 실적을 확인하세요.",
  alternates: {
    canonical: "https://www.asbsquash.co.kr/references",
  },
  openGraph: {
    title: "ASB Squash 시공 실적",
    description: "국내외 주요 경기장 및 대회 공식 코트 실적",
    url: "https://www.asbsquash.co.kr/references",
    images: ["/ASB-1024x1024.png"],
  },
};

export default function ReferencesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
