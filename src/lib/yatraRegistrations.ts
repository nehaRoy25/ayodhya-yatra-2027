import { promises as fs } from "fs";
import path from "path";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabaseServer";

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

interface SupabaseRegistrationRow {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  whatsapp: string;
  email: string;
  city_country: string;
  iskcon_center: string;
  devotee_count: number;
  preferred_tier: string;
  heard_from: string;
  notes: string;
  status: RegistrationStatus;
  coordinator_notes: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "ayodhya-2027-registrations.json");

let writeQueue: Promise<unknown> = Promise.resolve();

function enqueueWrite<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => undefined);
  return next;
}

function mapSupabaseRow(row: SupabaseRegistrationRow): YatraRegistration {
  return {
    id: row.id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    fullName: row.full_name,
    whatsapp: row.whatsapp,
    email: row.email,
    cityCountry: row.city_country,
    iskconCenter: row.iskcon_center || "",
    devoteeCount: row.devotee_count || 1,
    preferredTier: row.preferred_tier || "Flexible / Undecided",
    heardFrom: row.heard_from || "ISKCON News Article",
    notes: row.notes || "",
    status: row.status || "New",
    coordinatorNotes: row.coordinator_notes || "",
  };
}

export function getStorageMode(): "supabase" | "local" {
  return isSupabaseConfigured() ? "supabase" : "local";
}

async function ensureLocalDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf8");
  }
}

async function readLocalRegistrations(): Promise<YatraRegistration[]> {
  await ensureLocalDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as YatraRegistration[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalRegistrations(
  list: YatraRegistration[]
): Promise<void> {
  await ensureLocalDataFile();
  const tmpPath = `${DATA_FILE}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(list, null, 2), "utf8");
  await fs.rename(tmpPath, DATA_FILE);
}

function generateRegistrationId(): string {
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  const timePart = Date.now().toString(36).slice(-4).toUpperCase();
  return `AYO27-${timePart}${randomPart}`;
}

export async function readRegistrations(): Promise<YatraRegistration[]> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("yatra_registrations")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(`Supabase read failed: ${error.message}`);
    }
    return ((data || []) as SupabaseRegistrationRow[]).map(mapSupabaseRow);
  }

  return readLocalRegistrations();
}

export async function addRegistration(
  input: NewRegistrationInput
): Promise<YatraRegistration> {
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
    devoteeCount: Math.max(1, Math.min(50, Number(input.devoteeCount) || 1)),
    preferredTier: (input.preferredTier || "Flexible / Undecided").trim(),
    heardFrom: (input.heardFrom || "ISKCON News Article").trim(),
    notes: (input.notes || "").trim(),
    status: "New",
    coordinatorNotes: "",
  };

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("yatra_registrations")
      .insert({
        id: record.id,
        full_name: record.fullName,
        whatsapp: record.whatsapp,
        email: record.email,
        city_country: record.cityCountry,
        iskcon_center: record.iskconCenter,
        devotee_count: record.devoteeCount,
        preferred_tier: record.preferredTier,
        heard_from: record.heardFrom,
        notes: record.notes,
        status: record.status,
        coordinator_notes: record.coordinatorNotes,
      })
      .select("*")
      .single();

    if (error) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    return mapSupabaseRow(data as SupabaseRegistrationRow);
  }

  return enqueueWrite(async () => {
    const list = await readLocalRegistrations();
    list.unshift(record);
    await writeLocalRegistrations(list);
    return record;
  });
}

export async function updateRegistration(
  id: string,
  updates: { status?: RegistrationStatus; coordinatorNotes?: string }
): Promise<YatraRegistration | null> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const patch: Record<string, string> = {};
    if (updates.status !== undefined) patch.status = updates.status;
    if (updates.coordinatorNotes !== undefined) {
      patch.coordinator_notes = updates.coordinatorNotes;
    }

    const { data, error } = await supabase
      .from("yatra_registrations")
      .update(patch)
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase update failed: ${error.message}`);
    }
    return data ? mapSupabaseRow(data as SupabaseRegistrationRow) : null;
  }

  return enqueueWrite(async () => {
    const list = await readLocalRegistrations();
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
    await writeLocalRegistrations(list);
    return updated;
  });
}

export async function deleteRegistration(id: string): Promise<boolean> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error, count } = await supabase
      .from("yatra_registrations")
      .delete({ count: "exact" })
      .eq("id", id);

    if (error) {
      throw new Error(`Supabase delete failed: ${error.message}`);
    }
    return (count ?? 0) > 0;
  }

  return enqueueWrite(async () => {
    const list = await readLocalRegistrations();
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length === list.length) return false;
    await writeLocalRegistrations(filtered);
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
