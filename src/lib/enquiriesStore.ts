import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");

function loadInitialEnquiries(): EnquiryRecord[] {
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
    // Fallback to in-memory store on read-only serverless filesystems
  }

  globalThis.__jsrEnquiries = [];
  return globalThis.__jsrEnquiries;
}

function persistEnquiries(records: EnquiryRecord[]): void {
  globalThis.__jsrEnquiries = records;
  try {
    if (!existsSync(DATA_DIR)) {
      mkdirSync(DATA_DIR, { recursive: true });
    }
    writeFileSync(DATA_FILE, JSON.stringify(records, null, 2), "utf8");
  } catch {
    // Ignore write failures on read-only serverless environments
  }
}

export function listEnquiries(): EnquiryRecord[] {
  return [...loadInitialEnquiries()].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function addEnquiry(input: EnquiryInput): EnquiryRecord {
  const records = loadInitialEnquiries();
  const record: EnquiryRecord = {
    ...input,
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  persistEnquiries([record, ...records]);
  return record;
}

export function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): EnquiryRecord | null {
  const records = loadInitialEnquiries();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const updated: EnquiryRecord = { ...records[idx], status };
  const next = [...records];
  next[idx] = updated;
  persistEnquiries(next);
  return updated;
}

export function deleteEnquiry(id: string): boolean {
  const records = loadInitialEnquiries();
  const next = records.filter((r) => r.id !== id);
  if (next.length === records.length) return false;
  persistEnquiries(next);
  return true;
}
