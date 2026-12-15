import Link from "next/link";
import type { Metadata } from "next";

// 개인정보처리방침.
// 문의 양식의 항목이나 보관 기간이 바뀌면 이 페이지와 문의 양식의 "내용 보기"(contact/page.tsx)를 같이 고칩니다.
export const metadata: Metadata = {
    title: "개인정보처리방침 | ASB Squash",
    description: "ASB SQUASH 홈페이지 문의 양식의 개인정보 처리 목적, 항목, 보유 기간과 담당 부서를 안내합니다.",
    alternates: {
        canonical: "https://www.asbsquash.co.kr/privacy",
    },
};

const EFFECTIVE_DATE = "2026년 12월 15일";
const PREVIOUS_DATE = "2026년 12월 10일";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="mt-12">
            <h2 className="mb-4 text-[19px] font-bold text-[#171717]">{title}</h2>
            {children}
        </section>
    );
}

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
    return (
        <dl className="border-b border-gray-200 text-[15px]">
            {rows.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-t border-gray-200 py-3 sm:grid-cols-[160px_1fr] sm:gap-4">
                    <dt className="font-semibold text-gray-800">{label}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}

export default function PrivacyPage() {
    return (
        <section className="bg-white px-6 py-20 text-gray-600">
            <div className="mx-auto max-w-3xl break-keep text-[15px] leading-[1.85]">
                <p className="mb-6 text-[13px] font-bold tracking-[0.3em] text-[#C62828]">PRIVACY POLICY</p>
                <h1 className="mb-3 text-[34px] font-extrabold text-[#171717] md:text-[40px]">개인정보처리방침</h1>
                <p className="mb-10 text-sm text-gray-500">시행일 {EFFECTIVE_DATE}</p>

                <p>
                    ASB SQUASH(이하 &quot;회사&quot;)는 홈페이지(www.asbsquash.co.kr) 문의 양식으로 받는 개인정보를
                    「개인정보 보호법」에 따라 아래와 같이 처리합니다.
                </p>

                <Section title="1. 처리 목적과 항목">
                    <Rows
                        rows={[
                            ["목적", "홈페이지로 받은 문의에 대한 답변과 상담"],
                            ["필수 항목", "성함, 회사명, 이메일 주소, 연락처, 문의 유형, 관심 제품, 상세 내용"],
                            ["선택 항목", "직함"],
                            ["자동 생성 정보", "홈페이지를 이용하는 과정에서 접속 기록(IP 주소, 접속 일시, 브라우저 정보)이 서버에 생성될 수 있습니다."],
                        ]}
                    />
                </Section>

                <Section title="2. 보유 기간과 파기">
                    <p>
                        문의일로부터 3년간 보관한 뒤 지체 없이 파기합니다. 다른 법령에 따라 보관해야 하는 경우에는 그 기간 동안 따로
                        보관합니다. 전자 파일은 복구할 수 없는 방법으로 지우고, 종이 문서는 분쇄합니다. 회사 내부 업무 시스템에 보관한
                        문의 기록은 문의일로부터 3년이 지나면 자동으로 삭제됩니다.
                    </p>
                </Section>

                <Section title="3. 제3자 제공">
                    <p>개인정보를 제3자에게 제공하지 않습니다. 법령에 특별한 규정이 있는 경우만 예외로 합니다.</p>
                </Section>

                <Section title="4. 처리 위탁과 국외 이전">
                    <p className="mb-4">회사는 홈페이지, 이메일, 회사 내부 업무 시스템의 운영을 아래 업체에 맡기고 있습니다.</p>
                    <Rows
                        rows={[
                            ["Vercel Inc.", "홈페이지와 회사 내부 업무 시스템의 서버 운영"],
                            ["Databricks, Inc. (Neon)", "회사 내부 업무 시스템의 데이터베이스 운영(문의 기록 보관)"],
                            ["(주)가비아", "회사 이메일(하이웍스) 운영"],
                        ]}
                    />
                    <p className="mb-4 mt-8">
                        문의 양식의 내용은 회사 메일과 회사 내부 업무 시스템으로 전달·보관되는 과정에서 아래와 같이 국외로 이전됩니다.
                    </p>
                    <Rows
                        rows={[
                            ["이전받는 자", "Vercel Inc. (privacy@vercel.com)"],
                            ["이전 국가", "미국, 싱가포르"],
                            ["이전 시기와 방법", "문의 양식을 보낼 때 인터넷 통신망으로 전송"],
                            ["이전 항목", "문의 양식에 입력한 항목, 접속 기록"],
                            ["이용 목적과 보유 기간", "문의 내용을 회사 메일과 회사 내부 업무 시스템으로 전달하기 위한 서버 처리. Vercel 서버에는 문의 내용을 따로 보관하지 않으며, 접속 기록은 업체 정책에 따른 기간 동안 보관된 뒤 삭제됩니다."],
                        ]}
                    />
                    <div className="mt-6">
                        <Rows
                            rows={[
                                ["이전받는 자", "Databricks, Inc. (Neon 데이터베이스, privacy@databricks.com)"],
                                ["이전 국가", "싱가포르"],
                                ["이전 시기와 방법", "문의 양식을 보낼 때 인터넷 통신망으로 전송"],
                                ["이전 항목", "문의 양식에 입력한 항목"],
                                ["이용 목적과 보유 기간", "회사 직원이 문의를 확인하고 답변 여부를 관리하기 위한 보관. 문의일로부터 3년이 지나면 자동으로 삭제됩니다."],
                            ]}
                        />
                    </div>
                    <div className="mt-6">
                        <Rows
                            rows={[
                                ["거부 방법", "국외 이전을 원하지 않으시면 문의 양식 대신 전화나 이메일로 문의해 주세요. 이 경우 문의 양식은 이용할 수 없습니다."],
                            ]}
                        />
                    </div>
                </Section>

                <Section title="5. 정보주체의 권리와 행사 방법">
                    <p>
                        언제든지 개인정보의 열람, 정정, 삭제, 처리 정지를 요구하실 수 있습니다. 아래 고객지원팀에 이메일이나
                        전화로 요청하시면 지체 없이 조치합니다.
                    </p>
                </Section>

                <Section title="6. 안전성 확보 조치">
                    <p>홈페이지와 서버 사이의 통신은 암호화(HTTPS)하고, 문의 메일과 회사 내부 업무 시스템의 문의 기록은 로그인한 업무 담당 직원만 열람합니다.</p>
                </Section>

                <Section title="7. 쿠키">
                    <p>홈페이지는 쿠키를 사용하지 않습니다.</p>
                </Section>

                <Section title="8. 개인정보 보호 담당 부서">
                    <Rows
                        rows={[
                            ["담당 부서", "고객지원팀"],
                            ["전화", "031-717-1180"],
                            ["이메일", "globe@globecorp.co.kr"],
                        ]}
                    />
                </Section>

                <Section title="9. 권익침해 구제 방법">
                    <p className="mb-4">개인정보 침해에 대한 상담이나 신고가 필요하시면 아래 기관에 문의하실 수 있습니다.</p>
                    <Rows
                        rows={[
                            ["개인정보분쟁조정위원회", "1833-6972 (www.kopico.go.kr)"],
                            ["개인정보침해신고센터", "118 (privacy.kisa.or.kr)"],
                            ["대검찰청", "1301 (www.spo.go.kr)"],
                            ["경찰청", "182 (ecrm.police.go.kr)"],
                        ]}
                    />
                </Section>

                <Section title="10. 시행일">
                    <p>이 방침은 {EFFECTIVE_DATE}부터 적용됩니다. 내용이 바뀌면 이 페이지로 알립니다.</p>
                    <p className="mt-3">
                        바뀐 내용({EFFECTIVE_DATE}): 보유 기간을 문의일로부터 1년에서 3년으로 바꾸고(2항), 문의 기록을 회사 내부 업무 시스템에 보관하는 내용(2항, 4항, 6항)을 더했습니다.
                        이전 방침은 {PREVIOUS_DATE}부터 적용되었습니다.
                    </p>
                </Section>

                <div className="mt-16">
                    <Link
                        href="/contact"
                        className="inline-block rounded-md border border-gray-300 px-[30px] py-[14px] text-[15px] font-semibold text-[#171717] transition-colors hover:border-gray-500"
                    >
                        문의하기
                    </Link>
                </div>
            </div>
        </section>
    );
}
