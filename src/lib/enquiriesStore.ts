import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export type EnquiryStatus = "new" | "in_progress" | "quoted" | "completed";

export interface EnquiryInput {
  companyName: string;
  contactPerson: string;
  mobile: string;
  email?: string;
  pickup: string;
  delivery: string;
  cargoType: string;
  loadDetails?: string;
  vehicleReq: string;
  frequency: string;
  notes?: string;
}

export interface EnquiryRecord extends EnquiryInput {
  id: string;
  createdAt: string;
  status: EnquiryStatus;
}

declare global {
  var __jsrEnquiries: EnquiryRecord[] | undefined;
}

const KV_KEY = "jsr:enquiries";
const DATA_DIR =
  process.env.VERCEL === "1"
    ? os.tmpdir()
    : path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "jsr-enquiries.json");

function getKvConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

export function isPersistentKvEnabled(): boolean {
  return getKvConfig() !== null;
}

async function kvGetAll(): Promise<EnquiryRecord[] | null> {
  const kv = getKvConfig();
  if (!kv) return null;

  try {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data.result) return [];
    const parsed = JSON.parse(data.result) as EnquiryRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return null;
  }
}

async function kvSaveAll(records: EnquiryRecord[]): Promise<boolean> {
  const kv = getKvConfig();
  if (!kv) return false;

  try {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(KV_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(records)),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function loadLocalEnquiries(): EnquiryRecord[] {
  if (globalThis.__jsrEnquiries) {
    return globalThis.__jsrEnquiries;
  }

  try {
    if (existsSync(DATA_FILE)) {
      const raw = readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as EnquiryRecord[];
      if (Array.isArray(parsed)) {
        globalThis.__jsrEnquiries = parsed;
        return parsed;
      }
    }
  } catch {
    // Fallback to in-memory
  }

  globalThis.__jsrEnquiries = [];
  return globalThis.__jsrEnquiries;
}

function persistLocalEnquiries(records: EnquiryRecord[]): void {
  globalThis.__jsrEnquiries = records;
  try {
    if (!existsSync(DATA_DIR)) {
      mkdirSync(DATA_DIR, { recursive: true });
    }
    writeFileSync(DATA_FILE, JSON.stringify(records, null, 2), "utf8");
  } catch {
    // Ignore write failures
  }
}

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const kvRecords = await kvGetAll();
  const records = kvRecords ?? loadLocalEnquiries();
  return [...records].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function addEnquiry(input: EnquiryInput): Promise<EnquiryRecord> {
  const kvRecords = await kvGetAll();
  const records = kvRecords ?? loadLocalEnquiries();

  const record: EnquiryRecord = {
    ...input,
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };

  const next = [record, ...records];
  const savedToKv = await kvSaveAll(next);
  if (!savedToKv) {
    persistLocalEnquiries(next);
  }
  return record;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<EnquiryRecord | null> {
  const kvRecords = await kvGetAll();
  const records = kvRecords ?? loadLocalEnquiries();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const updated: EnquiryRecord = { ...records[idx], status };
  const next = [...records];
  next[idx] = updated;

  const savedToKv = await kvSaveAll(next);
  if (!savedToKv) {
    persistLocalEnquiries(next);
  }
  return updated;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const kvRecords = await kvGetAll();
  const records = kvRecords ?? loadLocalEnquiries();
  const next = records.filter((r) => r.id !== id);
  if (next.length === records.length) return false;

  const savedToKv = await kvSaveAll(next);
  if (!savedToKv) {
    persistLocalEnquiries(next);
  }
  return true;
}
