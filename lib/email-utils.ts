// lib/email-utils.ts

export type EmailCategory = 'projects' | 'events' | 'no-reply' | 'newsletter' | 'contact' | 'default';

const POSTA_API_URL = process.env.POSTA_API_URL || "https://posta.thescene.co.in";
const POSTA_API_KEY = process.env.POSTA_API_KEY;
const POSTA_EMAIL_DOMAIN = process.env.POSTA_EMAIL_DOMAIN || "rotaractswarnabengaluru.in";

const GMAIL_CLIENT_ID = process.env.GMAIL_CLIENT_ID;
const GMAIL_CLIENT_SECRET = process.env.GMAIL_CLIENT_SECRET;
const GMAIL_REFRESH_TOKEN = process.env.GMAIL_REFRESH_TOKEN;
const GMAIL_USER = process.env.GMAIL_USER || "rcsb.allert@gmail.com";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rotaractswarnabengaluru.in";

/**
 * Returns the appropriate sender RFC 5322 string based on the context/category:
 * - projects:   Rotaract Swarna Bengaluru - Projects <projects@rotaractswarnabengaluru.in>
 * - events:     Rotaract Swarna Bengaluru - Events <events@rotaractswarnabengaluru.in>
 * - no-reply:   Rotaract Swarna Bengaluru <no-reply@rotaractswarnabengaluru.in>
 * - newsletter: Rotaract Swarna Bengaluru Newsletter <newsletter@rotaractswarnabengaluru.in>
 * - contact:    Rotaract Swarna Bengaluru <contact@rotaractswarnabengaluru.in>
 */
export function getSenderEmail(category: EmailCategory = 'default'): string {
    const domain = POSTA_EMAIL_DOMAIN;
    switch (category) {
        case 'projects':
            return process.env.EMAIL_FROM_PROJECTS || `Rotaract Swarna Bengaluru - Projects <projects@${domain}>`;
        case 'events':
            return process.env.EMAIL_FROM_EVENTS || `Rotaract Swarna Bengaluru - Events <events@${domain}>`;
        case 'no-reply':
            return process.env.EMAIL_FROM_NOREPLY || `Rotaract Swarna Bengaluru <no-reply@${domain}>`;
        case 'newsletter':
            return process.env.EMAIL_FROM_NEWSLETTER || `Rotaract Swarna Bengaluru Newsletter <newsletter@${domain}>`;
        case 'contact':
            return process.env.EMAIL_FROM_CONTACT || `Rotaract Swarna Bengaluru <contact@${domain}>`;
        default:
            return process.env.EMAIL_FROM || `Rotaract Swarna Bengaluru <no-reply@${domain}>`;
    }
}

export interface PostaSendParams {
    to: string | string[];
    subject: string;
    html: string;
    text?: string;
    from?: string;
    category?: EmailCategory;
    unsubscribeUrl?: string;
}

/**
 * Send an email directly via the Posta HTTP API.
 */
export async function sendEmailPosta({
    to,
    subject,
    html,
    text,
    from,
    category,
    unsubscribeUrl
}: PostaSendParams) {
    if (!POSTA_API_KEY) {
        throw new Error("POSTA_API_KEY is not configured.");
    }

    const sender = from || getSenderEmail(category || 'default');
    const recipients = Array.isArray(to) ? to : [to];

    const payload: Record<string, any> = {
        from: sender,
        to: recipients,
        subject,
        html,
    };

    if (text) {
        payload.text = text;
    }

    if (unsubscribeUrl) {
        payload.unsubscribe = {
            url: unsubscribeUrl,
            one_click: true
        };
    }

    const apiUrl = `${POSTA_API_URL.replace(/\/+$/, '')}/api/v1/emails/send`;
    const res = await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${POSTA_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const errMsg = errData.error?.message || errData.error?.error || errData.error || `HTTP ${res.status}: Failed to send via Posta`;
        throw new Error(typeof errMsg === 'string' ? errMsg : JSON.stringify(errMsg));
    }

    return await res.json();
}

export async function getGmailAccessToken() {
    const params = new URLSearchParams({
        client_id: GMAIL_CLIENT_ID!,
        client_secret: GMAIL_CLIENT_SECRET!,
        refresh_token: GMAIL_REFRESH_TOKEN!,
        grant_type: 'refresh_token',
    });

    const res = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
    });

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(`Failed to refresh Gmail token: ${JSON.stringify(errorData)}`);
    }

    const data = await res.json();
    return data.access_token;
}

// Helper for Edge-safe Base64 encoding (handles UTF-8)
export function encodeB64(str: string): string {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

export function encodeB64Url(str: string): string {
    return encodeB64(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function createRawEmail(to: string, from: string, subject: string, html: string): string {
    const utf8Subject = `=?utf-8?B?${encodeB64(subject)}?=`;

    const emailLines = [
        `From: ${from}`,
        `To: ${to}`,
        `Subject: ${utf8Subject}`,
        `MIME-Version: 1.0`,
        `Content-Type: text/html; charset=utf-8`,
        `Content-Transfer-Encoding: base64`,
        ``,
        encodeB64(html),
    ];

    return encodeB64Url(emailLines.join('\r\n'));
}

export function buildEmailHtml(subject: string, body: string, unsubscribeUrl?: string, hideVisitWebsite = false): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body { background: #0a0f1e; color: #c8d0e0; font-family: Arial, sans-serif; }
    .container { max-width: 600px; margin: 40px auto; background: #0d1528; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,215,0,0.15); }
    .header { background: linear-gradient(135deg,#0a0f1e 0%,#1a2744 100%); padding: 32px 40px; border-bottom: 2px solid #C9982A; }
    .content { padding: 32px 40px; }
    .footer { background: #090e1a; padding: 20px 40px; border-top: 1px solid rgba(255,255,255,0.06); text-align: center; }
  </style>
</head>
<body style="margin:0;padding:40px 0;background:#0a0f1e;">
  <div class="container" style="max-width: 600px; margin: 0 auto; background: #0d1528; border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,215,0,0.15);">
    <div class="header" style="background: linear-gradient(135deg,#0a0f1e 0%,#1a2744 100%); padding: 32px 40px; border-bottom: 2px solid #C9982A;">
      <div style="margin-bottom:20px; background:#ffffff; display:inline-block; padding:8px; border-radius:8px; line-height: 0;">
        <img src="https://rotaractswarnabengaluru.in/logo.png" alt="RCSB Logo" style="height:44px; width:auto; border:0; display:block;" />
      </div>
      <p style="margin:0;color:#C9982A;font-size:11px;text-transform:uppercase;letter-spacing:2px;font-weight:700;">Rotaract Club of Swarna Bengaluru</p>
      <h1 style="margin:8px 0 0;color:#ffffff;font-size:24px;font-weight:900;letter-spacing:-0.5px;">${subject}</h1>
    </div>
    <div class="content" style="padding: 32px 40px; color:#c8d0e0; font-size:15px; line-height: 1.7;">
      ${body}
      ${hideVisitWebsite ? '' : `
      <div style="margin-top:32px;">
        <a href="${SITE_URL}" style="display:inline-block;background:#C9982A;color:#0a0f1e;text-decoration:none;font-weight:700;padding:12px 28px;border-radius:8px;font-size:14px;">
          Visit the Website →
        </a>
      </div>
      `}
    </div>
    <div class="footer" style="background:#090e1a; padding:40px 40px; border-top: 1px solid rgba(255,255,255,0.06); text-align:center;">
      <div style="margin-bottom:28px;">
        <a href="https://www.instagram.com/rotaract_swarnabengaluru" style="display:inline-block; margin:0 10px; text-decoration:none;">
          <img src="https://img.icons8.com/ios-filled/50/C9982A/instagram-new.png" alt="IG" style="width:24px; height:24px;" />
        </a>
        <a href="https://www.facebook.com/rotaractswarnabengaluru/" style="display:inline-block; margin:0 10px; text-decoration:none;">
          <img src="https://img.icons8.com/ios-filled/50/C9982A/facebook-new.png" alt="FB" style="width:24px; height:24px;" />
        </a>
        <a href="https://linkedin.com/company/rotaract-club-of-swarna-bengaluru" style="display:inline-block; margin:0 10px; text-decoration:none;">
          <img src="https://img.icons8.com/ios-filled/50/C9982A/linkedin.png" alt="LI" style="width:24px; height:24px;" />
        </a>
        <a href="https://x.com/RCSwarnaB" style="display:inline-block; margin:0 10px; text-decoration:none;">
          <img src="https://img.icons8.com/ios-filled/50/C9982A/twitterx.png" alt="X" style="width:24px; height:24px;" />
        </a>
        <a href="https://www.youtube.com/channel/UCE4XQBKSjPs8rj5xyH6FOxA" style="display:inline-block; margin:0 10px; text-decoration:none;">
          <img src="https://img.icons8.com/ios-filled/50/C9982A/youtube-play.png" alt="YT" style="width:24px; height:24px;" />
        </a>
      </div>
      
      <div style="margin-bottom:24px; color:#c8d0e0; font-size:12px; line-height:1.6;">
        <p style="margin:0; font-weight:700; color:#ffffff;">Rotaract Club of Swarna Bengaluru</p>
        <p style="margin:4px 0 0;">Rotary House of Friendship, 11 Lavelle Road, Bengaluru</p>
        <p style="margin:2px 0 0;"><a href="mailto:rota.rcbs@gmail.com" style="color:#C9982A; text-decoration:none;">rota.rcbs@gmail.com</a> | <a href="${SITE_URL}" style="color:#C9982A; text-decoration:none;">Visit Website</a></p>
      </div>

      <p style="margin:0;color:#556677;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;">
        © 2026 Rotaract Club of Swarna Bengaluru
      </p>
      <p style="margin:16px 0 0;color:#556677;font-size:11px;">
        You're receiving this because you're a member of the RCSB community.
        ${unsubscribeUrl ? `<br/><br/><a href="${unsubscribeUrl}" style="color:#C9982A;text-decoration:underline;font-weight:600;">Unsubscribe from these emails</a>` : ''}
      </p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Main sendEmail function.
 * Uses Posta API as primary with dynamic sender routing; falls back to Gmail API if Posta is not configured.
 */
export async function sendEmail(
    to: string | string[],
    subject: string,
    body: string,
    unsubscribeUrl?: string,
    categoryOrFrom?: EmailCategory | string
) {
    const category: EmailCategory = 
        categoryOrFrom && ['projects', 'events', 'no-reply', 'newsletter', 'contact', 'default'].includes(categoryOrFrom as EmailCategory)
            ? (categoryOrFrom as EmailCategory)
            : 'default';

    const customFrom = categoryOrFrom && !['projects', 'events', 'no-reply', 'newsletter', 'contact', 'default'].includes(categoryOrFrom as EmailCategory)
        ? categoryOrFrom
        : undefined;

    const from = customFrom || getSenderEmail(category);
    const html = buildEmailHtml(subject, body, unsubscribeUrl);

    // 1. Primary: Posta API
    if (POSTA_API_KEY && !POSTA_API_KEY.includes('put_your')) {
        try {
            return await sendEmailPosta({
                to,
                subject,
                html,
                from,
                category,
                unsubscribeUrl,
            });
        } catch (postaErr: any) {
            console.error(`[Posta Send Failed] ${postaErr.message}. Attempting fallback...`);
            // If fallback not available, rethrow
            if (!GMAIL_REFRESH_TOKEN || GMAIL_REFRESH_TOKEN.includes('put_your')) {
                throw postaErr;
            }
        }
    }

    // 2. Fallback: Gmail API
    if (GMAIL_REFRESH_TOKEN && !GMAIL_REFRESH_TOKEN.includes('put_your')) {
        const accessToken = await getGmailAccessToken();
        const recipientStr = Array.isArray(to) ? to.join(', ') : to;
        const raw = createRawEmail(recipientStr, from, subject, html);

        const res = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/send`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ raw }),
        });

        if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.error?.message || "Failed to send via Gmail API");
        }

        return await res.json();
    }

    throw new Error("No active email service configured. Please set POSTA_API_KEY or GMAIL_REFRESH_TOKEN in environment variables.");
}

