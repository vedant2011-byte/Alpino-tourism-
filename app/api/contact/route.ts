import { NextResponse } from "next/server";
import { buildEmail, createReference, deliverEmail } from "@/lib/delivery";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "rate_limited",
        message:
          "You have sent several messages recently. Please wait a few minutes or email us directly.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "The request could not be read." },
      { status: 400 },
    );
  }

  if (typeof data.company === "string" && data.company.trim().length > 0) {
    return NextResponse.json({ ok: false, message: "Request rejected." }, { status: 400 });
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const message = String(data.message ?? "").trim();

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please add a little more detail.";
  if (message.length > 2000) errors.message = "Please keep your message under 2000 characters.";
  if (phone.replace(/[^\d]/g, "").length > 15) errors.phone = "Please check the phone number.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation",
        message: "Some details need your attention.",
        errors,
      },
      { status: 422 },
    );
  }

  const reference = createReference();
  const { html, text } = buildEmail({
    heading: "New website enquiry",
    intro:
      "A visitor has sent a message through the Alpine Tourismo contact form.",
    reference,
    message,
    fields: {
      Name: name,
      Email: email,
      Phone: phone || "Not provided",
    },
  });

  const delivery = await deliverEmail(
    `Website enquiry ${reference} — ${name}`,
    { html, text },
    email,
  );

  if (delivery.status === "not_configured") {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Online delivery is not configured yet. Please email or message us directly.",
      },
      { status: 503 },
    );
  }

  if (delivery.status === "failed") {
    return NextResponse.json(
      {
        ok: false,
        code: "delivery_failed",
        message:
          "We could not deliver your message just now. Please try again or email us directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      reference,
      message: "Thank you — your message has reached our team.",
    },
    { status: 201 },
  );
}
