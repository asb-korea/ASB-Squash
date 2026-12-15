// 문의 양식 내용을 회사 대시보드에도 한 부 남긴다(2026-12-15, 대시보드 D13).
// 대시보드 주소와 비밀키는 Vercel 설정(DASHBOARD_INQUIRY_URL, DASHBOARD_INQUIRY_SECRET)에만 둔다. 둘 중 하나라도 없으면 보내지 않는다.
// 대시보드가 느리거나 멈춰도 문의 메일과 방문자 화면에는 영향이 없게, 5초까지만 기다리고 실패해도 예외를 던지지 않는다.

export type InquiryRecord = {
    site: "globe" | "squash";
    name: string;
    company: string;
    jobTitle: string;
    email: string;
    phone: string;
    inquiryType: string;
    productInterest: string;
    message: string;
    // 회사 메일로 실제로 갔는지. 못 갔어도 대시보드에는 남겨 문의를 잃지 않게 한다.
    mailSent: boolean;
};

type RecordOptions = {
    url?: string;
    secret?: string;
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
    log?: (...args: unknown[]) => void;
};

export async function recordInquiry(record: InquiryRecord, options: RecordOptions = {}): Promise<boolean> {
    const url = options.url ?? process.env.DASHBOARD_INQUIRY_URL;
    const secret = options.secret ?? process.env.DASHBOARD_INQUIRY_SECRET;
    const log = options.log ?? ((...args: unknown[]) => console.warn(...args));
    if (!url || !secret) return false;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 5000);
    try {
        const response = await (options.fetchImpl ?? fetch)(url, {
            method: "POST",
            headers: { "content-type": "application/json", "x-asb-inquiry-secret": secret },
            body: JSON.stringify(record),
            signal: controller.signal,
            cache: "no-store",
        });
        if (!response.ok) {
            // 기록에는 상태 번호만 남긴다(문의 내용과 비밀키는 남기지 않는다).
            log("Dashboard copy refused:", response.status);
            return false;
        }
        return true;
    } catch (error) {
        log("Dashboard copy failed:", error instanceof Error ? error.name : "unknown");
        return false;
    } finally {
        clearTimeout(timer);
    }
}
