import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { inquiryHtml, readInquiry } from '@/lib/inquiryInput';
import { recordInquiry } from '@/lib/recordInquiry';
import { sendMailWithRetry } from '@/lib/sendMailWithRetry';

const FAILURE_MESSAGE = '메시지 전송 중 오류가 발생했습니다. 잠시 후 다시 시도하시거나 전화(070-4144-7837) 또는 이메일(info@asbsquash.co.kr)로 연락해 주세요.';

export async function POST(request: Request) {
    try {
        const inquiry = readInquiry(await request.json());
        if (!inquiry) {
            return NextResponse.json({ error: '필수 문의 정보와 이메일 주소를 확인해 주세요.' }, { status: 400 });
        }
        const { name, companyName, jobTitle, email, telephone, inquiryType, productInterest, message } = inquiry;

        const port = 465;
        // Clean up password (remove spaces and quotes if present)
        const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '').replace(/"/g, '') || '';

        // Transporter setup optimized for Hiworks
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: port,
            secure: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: smtpPass,
            },
            // 서버가 응답하지 않을 때 오래 붙잡혀 있지 않게 한다(다시 보내기 1번을 포함해도 1분 안팎).
            connectionTimeout: 10_000,
            greetingTimeout: 10_000,
            socketTimeout: 20_000,
        });

        const mailOptions = {
            // 보낸 주소는 항상 회사 계정이다(하이웍스 조건). 이름과 주소를 따로 넘겨서, 이름 칸의 글자가 주소로 해석되지 않게 한다.
            from: { name, address: process.env.SMTP_USER || '' },
            replyTo: { name: '', address: email }, // Reply to the user who filled the form
            // Support both English and Korean environment variable names caused by browser translation
            to: process.env.CONTACT_RECEIVER_EMAIL || (process.env as any)['연락처_수신자_이메일'] || "info@asbsquash.co.kr", 
            cc: process.env.SMTP_USER, // debug: send a copy to the sender to verify delivery (Used in previous project)
            subject: `[ASB Website Inquiry] New message from ${name} - ${companyName}`,
            text: `
                Name: ${name}
                Company: ${companyName}
                Job Title: ${jobTitle}
                Email: ${email}
                Phone: ${telephone}
                Type: ${inquiryType}
                Product Interest: ${productInterest}
                
                Message:
                ${message}
            `,
            html: inquiryHtml(inquiry),
        };

        console.log(`Attempting to send email to: ${mailOptions.to} (CC: ${mailOptions.cc})`);
        // 로그인은 발송할 때 한 번만 한다. 예전에는 연결 점검(verify)으로 한 번 더 로그인해서 하이웍스가 두 번째 로그인을 거절할 때가 있었다.
        let mailSent = false;
        try {
            await sendMailWithRetry(() => transporter.sendMail(mailOptions), {
                onRetry: (error) => console.warn("Mail send failed, retrying once:", error),
            });
            mailSent = true;
            console.log("Email sent successfully!");
        } catch (error) {
            console.error('Detailed Email send error:', error);
        }

        // 회사 대시보드에도 한 부 남긴다. 메일이 실패해도 남겨서 문의를 잃지 않게 하고,
        // 대시보드가 실패해도 방문자에게 보이는 결과는 메일 결과만 따른다(recordInquiry는 예외를 던지지 않는다).
        await recordInquiry({
            site: 'squash', name, company: companyName, jobTitle, email,
            phone: telephone, inquiryType, productInterest, message,
            mailSent,
        });

        if (!mailSent) {
            return NextResponse.json({ error: FAILURE_MESSAGE }, { status: 500 });
        }
        return NextResponse.json({ success: true, message: 'Email sent successfully' });

    } catch (error) {
        console.error('Detailed Email send error:', error);
        // 서버 오류 내용은 기록에만 남기고 방문자에게는 연락처를 안내한다.
        return NextResponse.json(
            { error: FAILURE_MESSAGE },
            { status: 500 }
        );
    }
}
