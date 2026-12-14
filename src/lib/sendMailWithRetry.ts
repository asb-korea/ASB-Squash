// 하이웍스가 로그인이나 연결을 가끔 거절한다(2026-12-14 확인: 535 authentication failed).
// 이런 오류일 때만 잠시 뒤 한 번 더 보낸다. 받는 주소 거절처럼 메일 자체의 문제는 다시 보내지 않는다.
const RETRYABLE_CODES = new Set(["EAUTH", "ECONNECTION", "ETIMEDOUT", "ESOCKET", "EDNS", "ETLS"]);

type RetryOptions = {
    retries?: number;
    delayMs?: number;
    wait?: (ms: number) => Promise<void>;
    onRetry?: (error: unknown, attempt: number) => void;
};

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const isRetryable = (error: unknown) =>
    typeof error === "object" && error !== null && RETRYABLE_CODES.has(String((error as { code?: unknown }).code));

export async function sendMailWithRetry<T>(send: () => Promise<T>, options: RetryOptions = {}): Promise<T> {
    const { retries = 1, delayMs = 3000, wait = sleep, onRetry } = options;
    for (let attempt = 0; ; attempt += 1) {
        try {
            return await send();
        } catch (error) {
            if (attempt >= retries || !isRetryable(error)) throw error;
            onRetry?.(error, attempt + 1);
            await wait(delayMs);
        }
    }
}
