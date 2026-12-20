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

const ADMIN_USERNAME = (
  process.env.ADMIN_USERNAME ?? BUSINESS_INFO.email
).toLowerCase();
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE ?? "jsr2026";

function isAuthorized(request: Request): boolean {
  const username = (request.headers.get("x-admin-username") ?? "")
    .trim()
    .toLowerCase();
  const passcode = request.headers.get("x-admin-passcode") ?? "";
  return (
    username === ADMIN_USERNAME &&
    passcode.length > 0 &&
    passcode === ADMIN_PASSCODE
  );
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

    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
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
