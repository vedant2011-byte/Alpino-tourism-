import { NextResponse } from "next/server";
import {
  serviceLabel,
  validateBooking,
  vehicleLabel,
  type BookingInput,
} from "@/lib/booking";
import {
  buildEmail,
  createReference,
  deliverEmail,
} from "@/lib/delivery";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = rateLimit(`booking:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "rate_limited",
        message:
          "You have sent several requests recently. Please wait a few minutes or contact us directly.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "The request was too large." },
      { status: 413 },
    );
  }

  let data: Partial<BookingInput>;
  try {
    data = JSON.parse(raw) as Partial<BookingInput>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "The request could not be read." },
      { status: 400 },
    );
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof data.company === "string" && data.company.trim().length > 0) {
    return NextResponse.json({ ok: false, message: "Request rejected." }, { status: 400 });
  }

  const input: BookingInput = {
    fullName: String(data.fullName ?? "").trim(),
    email: String(data.email ?? "").trim(),
    countryCode: String(data.countryCode ?? "").trim(),
    phone: String(data.phone ?? "").trim(),
    pickup: String(data.pickup ?? "").trim(),
    dropoff: String(data.dropoff ?? "").trim(),
    date: String(data.date ?? "").trim(),
    time: String(data.time ?? "").trim(),
    passengers: String(data.passengers ?? "").trim(),
    service: String(data.service ?? "").trim(),
    vehicle: String(data.vehicle ?? "").trim(),
    message: String(data.message ?? "").trim(),
  };

  const errors = validateBooking(input);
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
  const fullPhone = `${input.countryCode} ${input.phone}`;
  const { html, text } = buildEmail({
    heading: "New booking request",
    intro:
      "A new journey request has been submitted through the Alpine Tourismo website. Please review the details and reply with availability and a quotation.",
    reference,
    message: input.message || undefined,
    fields: {
      Name: input.fullName,
      Email: input.email,
      Phone: fullPhone,
      Service: serviceLabel(input.service),
      Vehicle: vehicleLabel(input.vehicle),
      Pickup: input.pickup,
      "Drop-off": input.dropoff,
      Date: input.date,
      Time: input.time,
      Passengers: input.passengers,
    },
  });

  const delivery = await deliverEmail(
    `Booking request ${reference} — ${serviceLabel(input.service)}`,
    { html, text },
    input.email,
  );

  if (delivery.status === "not_configured") {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Online delivery is not configured yet. Please email or message us directly and we will respond personally.",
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
          "We could not deliver your request just now. Please try again, or email us directly so nothing is missed.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      reference,
      message:
        "Your request has reached our team. We will reply with availability and a quotation.",
    },
    { status: 201 },
  );
}
