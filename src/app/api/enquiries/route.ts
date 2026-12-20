import { NextResponse } from "next/server";
import {
  addEnquiry,
  deleteEnquiry,
  isPersistentKvEnabled,
  listEnquiries,
  updateEnquiryStatus,
  type EnquiryInput,
  type EnquiryStatus,
} from "@/lib/enquiriesStore";
import { BUSINESS_INFO } from "@/lib/utils";

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE ?? "jsr2026";

function isAuthorized(request: Request): boolean {
  const provided = request.headers.get("x-admin-passcode") ?? "";
  return provided.length > 0 && provided === ADMIN_PASSCODE;
}

async function sendEmailNotification(
  input: EnquiryInput,
  enquiryId: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

  const textBody = [
    `New Transport Enquiry (${enquiryId})`,
    `----------------------------------------`,
    `Company Name: ${input.companyName}`,
    `Contact Person: ${input.contactPerson}`,
    `Mobile Number: ${input.mobile}`,
    `Email Address: ${input.email || "Not provided"}`,
    `Pickup Location: ${input.pickup}`,
    `Delivery Location: ${input.delivery}`,
    `Cargo Type: ${input.cargoType}`,
    `Load Details: ${input.loadDetails || "Not provided"}`,
    `Vehicle Requirement: ${input.vehicleReq}`,
    `Transportation Frequency: ${input.frequency}`,
    `Additional Requirements: ${input.notes || "None"}`,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `JAI SRI RAM TRANSPORT <${fromEmail}>`,
        to: [BUSINESS_INFO.email],
        reply_to: input.email || undefined,
        subject: `New Transport Enquiry [${enquiryId}] - ${input.companyName}`,
        text: textBody,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryInput>;

    const companyName = (body.companyName ?? "").trim();
    const contactPerson = (body.contactPerson ?? "").trim();
    const mobile = (body.mobile ?? "").trim();
    const pickup = (body.pickup ?? "").trim();
    const delivery = (body.delivery ?? "").trim();
    const cargoType = (body.cargoType ?? "").trim();

    if (
      !companyName ||
      !contactPerson ||
      mobile.replace(/[^0-9]/g, "").length < 10 ||
      !pickup ||
      !delivery ||
      !cargoType
    ) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required enquiry fields." },
        { status: 400 }
      );
    }

    const input: EnquiryInput = {
      companyName,
      contactPerson,
      mobile,
      email: (body.email ?? "").trim(),
      pickup,
      delivery,
      cargoType,
      loadDetails: (body.loadDetails ?? "").trim(),
      vehicleReq: (
        body.vehicleReq ?? "All Types / Custom Fleet Requirement"
      ).trim(),
      frequency: (body.frequency ?? "One-Time Transportation").trim(),
      notes: (body.notes ?? "").trim(),
    };

    const enquiry = await addEnquiry(input);
    const emailSent = await sendEmailNotification(input, enquiry.id);

    return NextResponse.json(
      { ok: true, enquiry, emailSent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    ok: true,
    persistentKv: isPersistentKvEnabled(),
    enquiries: await listEnquiries(),
  });
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: EnquiryStatus;
    };
    if (!body.id || !body.status) {
      return NextResponse.json(
        { ok: false, error: "Missing enquiry id or status." },
        { status: 400 }
      );
    }

    const updated = await updateEnquiryStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, enquiry: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as { id?: string };
    if (!body.id) {
      return NextResponse.json(
        { ok: false, error: "Missing enquiry id." },
        { status: 400 }
      );
    }

    const deleted = await deleteEnquiry(body.id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}
