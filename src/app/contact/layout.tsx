import { Metadata } from "next";

export const metadata: Metadata = {
  title: "문의하기 | ASB Squash",
  description: "ASB Squash 문의하기. 프로젝트 규모, 일정 또는 궁금하신 사항을 자유롭게 적어주세요.",
  alternates: {
    canonical: "https://www.asbsquash.co.kr/contact",
  },
  openGraph: {
    title: "문의하기 | ASB Squash",
    description: "ASB Squash 문의하기. 프로젝트 규모, 일정 또는 궁금하신 사항을 자유롭게 적어주세요.",
    images: ["/ASB-1024x1024.png"],
    url: "https://www.asbsquash.co.kr/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
