import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { inquiryHtml, readInquiry } from "../src/lib/inquiryInput.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const form = {
    name: "홍길동", companyName: "시험회사", jobTitle: "과장", email: "Hong@Example.com", telephone: "010-0000-0000",
    inquiryType: "견적 문의", productInterest: "ASB GameCourt", message: "안녕하세요.\n견적 부탁드립니다.",
};

test("an ordinary inquiry keeps every word the visitor wrote", () => {
    assert.deepEqual(readInquiry(form), form);
    assert.equal(readInquiry({ ...form, jobTitle: undefined }).jobTitle, "");
});

test("missing or blank required fields are refused", () => {
    for (const key of ["name", "companyName", "email", "telephone", "inquiryType", "productInterest", "message"]) {
        assert.equal(readInquiry({ ...form, [key]: "" }), null, key);
        assert.equal(readInquiry({ ...form, [key]: "  \n " }), null, key);
    }
    for (const body of [null, undefined, "text", 3, []]) assert.equal(readInquiry(body), null);
});

test("the email field takes exactly one ordinary address", () => {
    for (const email of ["주소아님", "a@x.example, b@y.example", "a@x.example;b@y.example", "a <a@x.example>", "a@b", "[x]".repeat(40000), { address: "a@x.example" }, ["a@x.example", "b@y.example"]]) {
        assert.equal(readInquiry({ ...form, email }), null, String(email).slice(0, 40));
    }
    for (const email of ["a.b+c@sub.example.co.kr", "o'neil@example.com", "x_y-z@example.com"]) assert.equal(readInquiry({ ...form, email }).email, email);
});

test("a huge value is cut to a fixed length and line breaks cannot enter mail headers", () => {
    const big = readInquiry({ ...form, name: "가".repeat(1e6), companyName: "a\r\nBcc: x@y.example", message: "나".repeat(1e6) });
    assert.equal(big.name.length, 80);
    assert.equal(big.companyName, "a Bcc: x@y.example");
    assert.equal(big.message.length, 5000);
    // 이모지 반쪽이 남지 않는다.
    assert.ok(readInquiry({ ...form, name: "가".repeat(79) + "😀" }).name.isWellFormed());
});

test("links, pictures and scripts typed by a visitor arrive as plain text", () => {
    const html = inquiryHtml(readInquiry({ ...form, name: "<b>길동</b>", message: '<a href="https://evil.example">눌러요</a><img src=x onerror=alert(1)> 3 < 5 & 좋아요' }));
    assert.doesNotMatch(html, /<a |<img|<b>/);
    assert.match(html, /&lt;a href=&quot;https:\/\/evil\.example&quot;&gt;눌러요&lt;\/a&gt;/);
    assert.match(html, /3 &lt; 5 &amp; 좋아요/);
});

test("the contact route uses the checked values only, and the visitor's name cannot change the sender address", () => {
    const route = read("src/app/api/contact/route.ts");
    assert.match(route, /readInquiry\(await request\.json\(\)\)/);
    assert.match(route, /from: \{ name, address: /);
    assert.match(route, /html: inquiryHtml\(inquiry\)/);
    assert.doesNotMatch(route, /from: `/);
});
