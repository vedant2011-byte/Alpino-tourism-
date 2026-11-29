type DeliveryResult =
  | { status: "sent"; id?: string }
  | { status: "not_configured" }
  | { status: "failed"; error: string };

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function rows(data: Record<string, string>): string {
  return Object.entries(data)
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e7e1d6;font:12px/1.5 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8a7a5c;white-space:nowrap;vertical-align:top;">${escapeHtml(
          label,
        )}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e7e1d6;font:14px/1.6 Arial,sans-serif;color:#1b1a18;">${escapeHtml(
          value,
        )}</td>
      </tr>`,
    )
    .join("");
}

export function buildEmail({
  heading,
  intro,
  fields,
  message,
  reference,
}: {
  heading: string;
  intro: string;
  fields: Record<string, string>;
  message?: string;
  reference: string;
}): { html: string; text: string } {
  const messageBlock = message
    ? `<p style="margin:0 0 8px;font:12px/1.5 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8a7a5c;">Message</p>
       <p style="margin:0 0 24px;font:14px/1.7 Arial,sans-serif;color:#1b1a18;white-space:pre-wrap;">${escapeHtml(
         message,
       )}</p>`
    : "";

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f4f1ea;">
  <div style="max-width:640px;margin:0 auto;padding:28px 18px;">
    <div style="background:#080808;padding:22px 26px;border-bottom:2px solid #c6a46a;">
      <p style="margin:0;font:11px/1.4 Arial,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#c6a46a;">Alpine Tourismo</p>
      <p style="margin:6px 0 0;font:16px/1.4 Georgia,serif;color:#ffffff;">${escapeHtml(
        heading,
      )}</p>
    </div>
    <div style="background:#ffffff;padding:26px;">
      <p style="margin:0 0 20px;font:14px/1.7 Arial,sans-serif;color:#3c3a35;">${escapeHtml(
        intro,
      )}</p>
      <table style="width:100%;border-collapse:collapse;margin:0 0 22px;">${rows(
        fields,
      )}</table>
      ${messageBlock}
      <p style="margin:0;font:12px/1.6 Arial,sans-serif;color:#8a7a5c;">Reference ${escapeHtml(
        reference,
      )} · sent from alpinetourismo.com</p>
    </div>
  </div>
</body></html>`;

  const text = [
    heading,
    `Reference: ${reference}`,
    "",
    ...Object.entries(fields).map(([label, value]) => `${label}: ${value}`),
    message ? `\nMessage:\n${message}` : "",
    "\nSent from alpinetourismo.com",
  ]
    .filter(Boolean)
    .join("\n");

  return { html, text };
}

export async function deliverEmail(
  subject: string,
  content: { html: string; text: string },
  replyTo?: string,
): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const webhook = process.env.BOOKING_WEBHOOK_URL;

  if (apiKey) {
    const to = process.env.BOOKING_TO_EMAIL || "info@alpinetourismo.com";
    const from =
      process.env.BOOKING_FROM_EMAIL ||
      "Alpine Tourismo Website <website@alpinetourismo.com>";

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject,
          html: content.html,
          text: content.text,
          reply_to: replyTo,
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error("Resend delivery failed", response.status, detail.slice(0, 400));
        return {
          status: "failed",
          error: "Our email provider rejected the message.",
        };
      }

      const payload = (await response.json()) as { id?: string };
      return { status: "sent", id: payload?.id };
    } catch (error) {
      console.error("Resend request error", error);
      return { status: "failed", error: "The email service could not be reached." };
    }
  }

  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.BOOKING_WEBHOOK_TOKEN
            ? { "x-booking-token": process.env.BOOKING_WEBHOOK_TOKEN }
            : {}),
        },
        body: JSON.stringify({ subject, ...content }),
      });

      if (!response.ok) {
        console.error("Webhook delivery failed", response.status);
        return { status: "failed", error: "The booking webhook rejected the request." };
      }
      return { status: "sent" };
    } catch (error) {
      console.error("Webhook request error", error);
      return { status: "failed", error: "The booking webhook could not be reached." };
    }
  }

  console.warn(
    "Booking delivery is not configured. Set RESEND_API_KEY or BOOKING_WEBHOOK_URL.",
  );
  return { status: "not_configured" };
}

export function createReference(): string {
  const now = new Date();
  const stamp = `${now.getFullYear()}${`${now.getMonth() + 1}`.padStart(
    2,
    "0",
  )}${`${now.getDate()}`.padStart(2, "0")}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AT-${stamp}-${random}`;
}
