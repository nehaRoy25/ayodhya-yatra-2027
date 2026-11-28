import { NextRequest, NextResponse } from "next/server";
import { isAdminRequestAuthorized } from "@/lib/adminAuth";
import {
  addRegistration,
  deleteRegistration,
  getStorageMode,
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

export async function GET(req: NextRequest) {
  if (!isAdminRequestAuthorized(req)) {
    return NextResponse.json(
      { error: "Unauthorized. Please log in at /ayodhya-yatra-2027/admin/login." },
      { status: 401 }
    );
  }

  try {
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
      storageMode: getStorageMode(),
      stats: {
        totalSubmissions: registrations.length,
        totalDevotees,
        byStatus,
      },
    });
  } catch (error) {
    console.error("Failed to fetch registrations:", error);
    return NextResponse.json(
      { error: "Unable to load registrations from database." },
      { status: 500 }
    );
  }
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
        storageMode: getStorageMode(),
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
  if (!isAdminRequestAuthorized(req)) {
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
  } catch (error) {
    console.error("Update registration error:", error);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAdminRequestAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id")?.trim() || "";
  if (!id) {
    return NextResponse.json(
      { error: "Registration ID is required." },
      { status: 400 }
    );
  }

  try {
    const removed = await deleteRegistration(id);
    if (!removed) {
      return NextResponse.json(
        { error: "Registration not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete registration error:", error);
    return NextResponse.json(
      { error: "Unable to delete registration." },
      { status: 500 }
    );
  }
}
