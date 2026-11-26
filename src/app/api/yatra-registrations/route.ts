import { NextRequest, NextResponse } from "next/server";
import {
  addRegistration,
  deleteRegistration,
  getAdminPasscode,
  readRegistrations,
  registrationsToCsv,
  RegistrationStatus,
  updateRegistration,
} from "@/lib/yatraRegistrations";

const VALID_STATUSES: RegistrationStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Waitlist",
];

function isAuthorized(req: NextRequest): boolean {
  const expected = getAdminPasscode();
  const headerPass =
    req.headers.get("x-admin-passcode")?.trim() ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  const queryPass = req.nextUrl.searchParams.get("passcode")?.trim();
  return headerPass === expected || queryPass === expected;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: "Unauthorized. Invalid coordinator passcode." },
      { status: 401 }
    );
  }

  const registrations = await readRegistrations();

  if (req.nextUrl.searchParams.get("format") === "csv") {
    const csv = registrationsToCsv(registrations);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="ayodhya-yatra-2027-registrations.csv"',
      },
    });
  }

  const totalDevotees = registrations.reduce(
    (sum, item) => sum + (item.devoteeCount || 1),
    0
  );
  const byStatus = registrations.reduce<Record<string, number>>((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  return NextResponse.json({
    registrations,
    stats: {
      totalSubmissions: registrations.length,
      totalDevotees,
      byStatus,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const fullName = String(body.fullName || "").trim();
    const whatsapp = String(body.whatsapp || "").trim();
    const email = String(body.email || "").trim();
    const cityCountry = String(body.cityCountry || "").trim();
    const devoteeCount = Number(body.devoteeCount || 1);

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const digitsOnly = whatsapp.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp number with country code." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (cityCountry.length < 2) {
      return NextResponse.json(
        { error: "Please enter your city and country." },
        { status: 400 }
      );
    }

    const record = await addRegistration({
      fullName,
      whatsapp,
      email,
      cityCountry,
      iskconCenter: body.iskconCenter,
      devoteeCount,
      preferredTier: body.preferredTier,
      heardFrom: body.heardFrom,
      notes: body.notes,
    });

    // Optional Google Sheets / external webhook mirror if configured.
    const webhookUrl = process.env.YATRA_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch((err) => {
        console.error("Yatra webhook forwarding failed:", err);
      });
    }

    return NextResponse.json(
      {
        success: true,
        registration: {
          id: record.id,
          fullName: record.fullName,
          devoteeCount: record.devoteeCount,
          createdAt: record.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Unable to process registration. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json(
        { error: "Registration ID is required." },
        { status: 400 }
      );
    }

    const status = body.status as RegistrationStatus | undefined;
    if (status && !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Invalid status value." },
        { status: 400 }
      );
    }

    const updated = await updateRegistration(id, {
      status,
      coordinatorNotes:
        body.coordinatorNotes !== undefined
          ? String(body.coordinatorNotes)
          : undefined,
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Registration not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, registration: updated });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id")?.trim() || "";
  if (!id) {
    return NextResponse.json(
      { error: "Registration ID is required." },
      { status: 400 }
    );
  }

  const removed = await deleteRegistration(id);
  if (!removed) {
    return NextResponse.json(
      { error: "Registration not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
