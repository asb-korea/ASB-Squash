import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sendMailWithRetry } from "../src/lib/sendMailWithRetry.ts";

const loginRefused = () => Object.assign(new Error("Invalid login: 535 authentication failed"), { code: "EAUTH" });
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("sends once when the first try works", async () => {
    let calls = 0;
    const result = await sendMailWithRetry(async () => { calls += 1; return "sent"; }, { wait: async () => {} });
    assert.equal(result, "sent");
    assert.equal(calls, 1);
});

test("tries again once, 3 seconds later, when the mail server refuses the login", async () => {
    let calls = 0;
    const waits = [];
    const result = await sendMailWithRetry(async () => {
        calls += 1;
        if (calls === 1) throw loginRefused();
        return "sent";
    }, { wait: async (ms) => { waits.push(ms); } });
    assert.equal(result, "sent");
    assert.equal(calls, 2);
    assert.deepEqual(waits, [3000]);
});

test("gives up after the second refusal", async () => {
    let calls = 0;
    await assert.rejects(
        sendMailWithRetry(async () => { calls += 1; throw loginRefused(); }, { wait: async () => {} }),
        /535/,
    );
    assert.equal(calls, 2);
});

test("does not try again when the message itself was rejected", async () => {
    let calls = 0;
    const rejected = Object.assign(new Error("Recipient rejected"), { code: "EENVELOPE" });
    await assert.rejects(
        sendMailWithRetry(async () => { calls += 1; throw rejected; }, { wait: async () => {} }),
        /Recipient rejected/,
    );
    assert.equal(calls, 1);
});

test("the contact route logs in once per inquiry (no separate verify) and sends through the retry", () => {
    const route = read("src/app/api/contact/route.ts");
    assert.doesNotMatch(route, /\.verify\(/);
    assert.match(route, /sendMailWithRetry\(/);
});

test("a failed inquiry tells the visitor the phone number and email, without server details", () => {
    const page = read("src/app/contact/page.tsx");
    assert.match(page, /잠시 후 다시 시도하시거나 전화\(070-4144-7837\) 또는 이메일\(info@asbsquash\.co\.kr\)로 연락해 주세요/);
    const route = read("src/app/api/contact/route.ts");
    assert.doesNotMatch(route, /메일 발송 실패: \$\{errorMessage\}/);
});
