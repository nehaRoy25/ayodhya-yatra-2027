import { promises as fs } from "fs";
import path from "path";

export type RegistrationStatus = "New" | "Contacted" | "Confirmed" | "Waitlist";

export interface YatraRegistration {
  id: string;
  createdAt: string;
  updatedAt: string;
  fullName: string;
  whatsapp: string;
  email: string;
  cityCountry: string;
  iskconCenter: string;
  devoteeCount: number;
  preferredTier: string;
  heardFrom: string;
  notes: string;
  status: RegistrationStatus;
  coordinatorNotes: string;
}

export interface NewRegistrationInput {
  fullName: string;
  whatsapp: string;
  email: string;
  cityCountry: string;
  iskconCenter?: string;
  devoteeCount: number;
  preferredTier?: string;
  heardFrom?: string;
  notes?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "ayodhya-2027-registrations.json");

// Serialize writes in-process to prevent concurrent JSON corruption.
let writeQueue: Promise<unknown> = Promise.resolve();

function enqueueWrite<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => undefined);
  return next;
}

export function getAdminPasscode(): string {
  return process.env.YATRA_ADMIN_PASSCODE?.trim() || "mayapur2027";
}

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf8");
  }
}

export async function readRegistrations(): Promise<YatraRegistration[]> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as YatraRegistration[]) : [];
  } catch {
    return [];
  }
}

async function writeRegistrations(list: YatraRegistration[]): Promise<void> {
  await ensureDataFile();
  const tmpPath = `${DATA_FILE}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(list, null, 2), "utf8");
  await fs.rename(tmpPath, DATA_FILE);
}

function generateRegistrationId(): string {
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `AYO27-${timePart}${randomPart}`;
}

export async function addRegistration(
  input: NewRegistrationInput
): Promise<YatraRegistration> {
  return enqueueWrite(async () => {
    const list = await readRegistrations();
    const now = new Date().toISOString();

    const record: YatraRegistration = {
      id: generateRegistrationId(),
      createdAt: now,
      updatedAt: now,
      fullName: input.fullName.trim(),
      whatsapp: input.whatsapp.trim(),
      email: input.email.trim().toLowerCase(),
      cityCountry: input.cityCountry.trim(),
      iskconCenter: (input.iskconCenter || "").trim(),
      devoteeCount: Math.max(1, Math.min(25, Number(input.devoteeCount) || 1)),
      preferredTier: (input.preferredTier || "Flexible / Undecided").trim(),
      heardFrom: (input.heardFrom || "ISKCON News Article").trim(),
      notes: (input.notes || "").trim(),
      status: "New",
      coordinatorNotes: "",
    };

    list.unshift(record);
    await writeRegistrations(list);
    return record;
  });
}

export async function updateRegistration(
  id: string,
  updates: { status?: RegistrationStatus; coordinatorNotes?: string }
): Promise<YatraRegistration | null> {
  return enqueueWrite(async () => {
    const list = await readRegistrations();
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) return null;

    const existing = list[idx];
    const updated: YatraRegistration = {
      ...existing,
      status: updates.status ?? existing.status,
      coordinatorNotes:
        updates.coordinatorNotes !== undefined
          ? updates.coordinatorNotes
          : existing.coordinatorNotes,
      updatedAt: new Date().toISOString(),
    };

    list[idx] = updated;
    await writeRegistrations(list);
    return updated;
  });
}

export async function deleteRegistration(id: string): Promise<boolean> {
  return enqueueWrite(async () => {
    const list = await readRegistrations();
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length === list.length) return false;
    await writeRegistrations(filtered);
    return true;
  });
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function registrationsToCsv(list: YatraRegistration[]): string {
  const headers = [
    "Registration ID",
    "Submitted At",
    "Full Name",
    "WhatsApp Number",
    "Email",
    "City & Country",
    "ISKCON Center",
    "Devotees Count",
    "Preferred Stay",
    "Source",
    "Devotee Notes",
    "Status",
    "Coordinator Notes",
  ];

  const rows = list.map((r) => [
    r.id,
    r.createdAt,
    r.fullName,
    r.whatsapp,
    r.email,
    r.cityCountry,
    r.iskconCenter,
    r.devoteeCount,
    r.preferredTier,
    r.heardFrom,
    r.notes,
    r.status,
    r.coordinatorNotes,
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\r\n");
}
