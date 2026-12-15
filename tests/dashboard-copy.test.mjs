import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { recordInquiry } from "../src/lib/recordInquiry.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const SITE = "squash";
const record = {
    site: SITE, name: "홍예시", company: "○○초등학교", jobTitle: "", email: "a@b.kr", phone: "",
    inquiryType: "구매", productInterest: "ASB 스마트코트", message: "내용", mailSent: true,
};
const quiet = () => {};

test("does nothing when the dashboard address or key is not set", async () => {
    let calls = 0;
    const fetchImpl = async () => { calls += 1; return new Response("{}"); };
    assert.equal(await recordInquiry(record, { url: "", secret: "k", fetchImpl, log: quiet }), false);
    assert.equal(await recordInquiry(record, { url: "https://d.example/api", secret: "", fetchImpl, log: quiet }), false);
    assert.equal(calls, 0);
});

test("posts the inquiry as JSON with the shared key", async () => {
    const seen = [];
    const fetchImpl = async (url, init) => { seen.push({ url, init }); return new Response('{"ok":true}', { status: 200 }); };
    assert.equal(await recordInquiry(record, { url: "https://d.example/api", secret: "k1", fetchImpl, log: quiet }), true);
    assert.equal(seen.length, 1);
    assert.equal(seen[0].url, "https://d.example/api");
    assert.equal(seen[0].init.method, "POST");
    assert.equal(seen[0].init.headers["x-asb-inquiry-secret"], "k1");
    assert.equal(seen[0].init.headers["content-type"], "application/json");
    assert.deepEqual(JSON.parse(seen[0].init.body), record);
});

test("never throws: a refusal, a network error or a slow dashboard all end as false", async () => {
    const logs = [];
    const log = (...args) => logs.push(args.join(" "));
    const refused = async () => new Response('{"error":"x"}', { status: 401 });
    const broken = async () => { throw new TypeError("fetch failed"); };
    const slow = (_url, init) => new Promise((_resolve, reject) => {
        init.signal.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" })));
    });
    const options = { url: "https://d.example/api", secret: "k", log };
    assert.equal(await recordInquiry(record, { ...options, fetchImpl: refused }), false);
    assert.equal(await recordInquiry(record, { ...options, fetchImpl: broken }), false);
    const started = Date.now();
    assert.equal(await recordInquiry(record, { ...options, fetchImpl: slow, timeoutMs: 30 }), false);
    assert.ok(Date.now() - started < 1000);
    assert.equal(logs.length, 3);
    assert.ok(logs.every((line) => !line.includes("k1") && !line.includes("홍예시")), "logs carry no key or personal data");
});

test("the contact route sends the mail first, then always leaves a copy with the mail result", () => {
    const route = read("src/app/api/contact/route.ts");
    const mailAt = route.indexOf("sendMailWithRetry(");
    const copyAt = route.indexOf("recordInquiry(");
    assert.ok(mailAt > 0 && copyAt > mailAt, "copy comes after the mail attempt");
    assert.match(route, new RegExp(`site: '${SITE}'`));
    assert.match(route, /mailSent,/);
    assert.match(route, /if \(!mailSent\)[\s\S]*FAILURE_MESSAGE/);
});

test("the privacy page names the dashboard storage, Singapore and the three-year deletion", () => {
    const page = read("src/app/privacy/page.tsx");
    assert.match(page, /Databricks, Inc\./);
    assert.match(page, /싱가포르/);
    assert.match(page, /3년이 지나면 자동으로 삭제/);
    assert.match(page, /회사 내부 업무 시스템/);
    assert.doesNotMatch(page, /전달한 뒤 문의 내용은 보관하지 않으며/);
});

test("cuts every field to the dashboard's limits, without splitting an emoji, so a long form is never refused", async () => {
    const seen = [];
    const fetchImpl = async (_url, init) => { seen.push(JSON.parse(init.body)); return new Response("{}", { status: 200 }); };
    const long = {
        ...record, name: "가".repeat(79) + "😀😀", company: "c".repeat(500), jobTitle: "j".repeat(500), email: "e".repeat(500),
        phone: "1".repeat(500), inquiryType: "t".repeat(500), productInterest: "p".repeat(500), message: "a".repeat(4999) + "😀" + "b".repeat(20000),
    };
    assert.equal(await recordInquiry(long, { url: "https://d.example/api", secret: "k", fetchImpl, log: quiet }), true);
    const sent = seen[0];
    const limits = { name: 80, company: 120, jobTitle: 120, email: 200, phone: 80, inquiryType: 80, productInterest: 120, message: 5000 };
    for (const [key, max] of Object.entries(limits)) {
        assert.ok(sent[key].length <= max, `${key} ≤ ${max}`);
        assert.ok(sent[key].isWellFormed(), `${key} has no half emoji`);
    }
    assert.ok(JSON.stringify(sent).length < 20000, "stays under the dashboard's size limit");
});

test("ignores stray spaces or a line break around the Vercel settings", async () => {
    const seen = [];
    const fetchImpl = async (url, init) => { seen.push({ url, key: init.headers["x-asb-inquiry-secret"] }); return new Response("{}", { status: 200 }); };
    process.env.DASHBOARD_INQUIRY_URL = " https://d.example/api\n";
    process.env.DASHBOARD_INQUIRY_SECRET = "k1\n";
    try {
        assert.equal(await recordInquiry(record, { fetchImpl, log: quiet }), true);
        assert.deepEqual(seen, [{ url: "https://d.example/api", key: "k1" }]);
        process.env.DASHBOARD_INQUIRY_SECRET = " \n";
        assert.equal(await recordInquiry(record, { fetchImpl, log: quiet }), false);
        assert.equal(seen.length, 1);
    } finally {
        delete process.env.DASHBOARD_INQUIRY_URL;
        delete process.env.DASHBOARD_INQUIRY_SECRET;
    }
});

test("the retention period is 3 years everywhere the visitor reads it (H6, owner decision 12-15)", () => {
    const privacy = read("src/app/privacy/page.tsx");
    const contact = read("src/app/contact/page.tsx");
    assert.match(privacy, /문의일로부터 3년간 보관한 뒤 지체 없이 파기/);
    assert.match(privacy, /1년에서 3년으로/);
    assert.match(contact, /<dd>문의일로부터 3년<\/dd>/);
    assert.doesNotMatch(privacy.replace(/1년에서 3년으로/g, ""), /1년/);
    assert.doesNotMatch(contact, /1년/);
});
