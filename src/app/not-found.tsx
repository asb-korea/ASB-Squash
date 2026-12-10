import Link from "next/link";
import type { Metadata } from "next";

// 없는 주소로 들어왔을 때 보이는 화면 (응답 코드는 404 그대로, 검색 제외는 Next가 자동으로 붙임)
export const metadata: Metadata = {
    title: "페이지를 찾을 수 없습니다 | ASB Squash",
    // 사이트 전체의 "index, follow"를 이 화면에서만 덮어씀
    robots: { index: false, follow: true },
};

const outline =
    "rounded-md border border-gray-300 px-[30px] py-[14px] text-[15px] font-semibold text-[#171717] transition-colors hover:border-gray-500";

export default function NotFound() {
    return (
        <section className="flex min-h-[78vh] items-center justify-center bg-white px-6 py-20 text-center text-[#171717]">
            <div>
                <p className="mb-[22px] text-[72px] font-extrabold leading-none text-[#C62828]">404</p>
                <h1 className="mb-4 text-[34px] font-extrabold">페이지를 찾을 수 없습니다</h1>
                <p className="mb-10 text-[17px] leading-[1.8] text-gray-500">
                    주소가 바뀌었거나 삭제된 페이지입니다.
                    <br />
                    아래 버튼으로 이동해 주세요.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="rounded-md bg-[#C62828] px-[30px] py-[14px] text-[15px] font-bold text-white transition-colors hover:bg-[#B71C1C]"
                    >
                        홈으로
                    </Link>
                    <Link href="/references" className={outline}>
                        프로젝트 보기
                    </Link>
                    <Link href="/contact" className={outline}>
                        문의하기
                    </Link>
                </div>
            </div>
        </section>
    );
}
