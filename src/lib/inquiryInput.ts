// 문의 양식으로 들어온 값을 확인하고 다듬는다(2026-12-17).
// 문의 주소(/api/contact)에는 화면을 거치지 않고 누구나 아무 값이나 보낼 수 있어서, 메일을 만들기 전에 여기서 한 번 거른다.

// 대시보드 표의 칸별 최대 글자 수(recordInquiry.ts의 LIMITS)와 같다. 문의 화면의 maxLength도 같은 값이다.
const LIMITS = { name: 80, companyName: 120, jobTitle: 120, email: 200, telephone: 80, inquiryType: 80, productInterest: 120, message: 5000 } as const;

export type Inquiry = Record<keyof typeof LIMITS, string>;

// 주소 한 개만 받는다. 쉼표·꺾쇠·괄호를 허용하면 여러 주소나 이름으로 해석될 수 있다.
const EMAIL = /^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+\.[^\s@,;:<>()[\]"\\]+$/;

// 글자가 아닌 값(객체·배열)은 빈칸으로 본다. 아주 긴 값은 먼저 잘라서 뒤의 처리 시간을 묶어 둔다.
// 자른 끝에 이모지 반쪽이 남으면 떼어 낸다.
const cut = (value: unknown, max: number) => (typeof value === "string" ? value : "").slice(0, max * 2).trim().slice(0, max).replace(/[\uD800-\uDBFF]$/, "").toWellFormed();

/** 필수 칸이 비었거나 이메일 주소 한 개가 아니면 null. */
export function readInquiry(body: unknown): Inquiry | null {
    if (!body || typeof body !== "object") return null;
    const source = body as Record<string, unknown>;
    if (typeof source.email === "string" && source.email.trim().length > LIMITS.email) return null;
    const inquiry = {} as Inquiry;
    for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
        const value = cut(source[key], LIMITS[key]);
        // 내용만 줄바꿈을 남긴다. 나머지는 메일 제목·보낸 사람 줄에 들어간다.
        inquiry[key] = key === "message" ? value : value.replace(/[\r\n]+/g, " ");
    }
    const blank = Object.entries(inquiry).some(([key, value]) => key !== "jobTitle" && !value);
    if (blank || !EMAIL.test(inquiry.email)) return null;
    return inquiry;
}

const escapeHtml = (value: string) => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

/** 회사로 가는 문의 메일 본문. 방문자가 쓴 글은 글자 그대로만 보인다. */
export function inquiryHtml(inquiry: Inquiry): string {
    const safe = Object.fromEntries(Object.entries(inquiry).map(([key, value]) => [key, escapeHtml(value)])) as Inquiry;
    return `
        <h2>New Inquiry Received</h2>
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Company:</strong> ${safe.companyName}</p>
        <p><strong>Job Title:</strong> ${safe.jobTitle || 'N/A'}</p>
        <p><strong>Email:</strong> ${safe.email}</p>
        <p><strong>Phone:</strong> ${safe.telephone}</p>
        <p><strong>Inquiry Type:</strong> ${safe.inquiryType}</p>
        <p><strong>Product Interest:</strong> ${safe.productInterest}</p>
        <br/>
        <h3>Message:</h3>
        <div style="background-color: #f4f4f4; padding: 15px; border-radius: 5px; white-space: pre-wrap;">
            ${safe.message}
        </div>
      `;
}
