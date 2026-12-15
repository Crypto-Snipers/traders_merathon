import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

const SHEET_URL =
  process.env.GOOGLE_SHEET_WEBHOOK_URL || "https://script.google.com/macros/s/AKfycbyQUaxW2czi2j0aCr84WRVQU5JDxiLA905j6urTnzDL9grc3G15QAPLi8FsVodRDjQT/exec";

const OCCUPATIONS = ["Student", "Working Professional", "Business"];
const EXPERIENCES = ["0 to 1 Year", "1 to 3 Years", "More than 3 Years"];

const clean = (v: unknown) => String(v ?? "").trim().slice(0, 200);

const BACKUP_FILE = path.join(process.cwd(), "registration.json");
let writeQueue: Promise<void> = Promise.resolve();

// Appends a lead to registration.json. Never throws, so a backup failure
// (e.g. read-only filesystem on serverless hosts) can't block the registration.
function saveBackup(lead: Record<string, string>) {
  writeQueue = writeQueue.then(async () => {
    try {
      let leads: unknown[] = [];
      try {
        const parsed = JSON.parse(await fs.readFile(BACKUP_FILE, "utf8"));
        if (Array.isArray(parsed)) leads = parsed;
      } catch {
        // missing or empty file: start fresh
      }
      leads.push({ ...lead, submittedAt: new Date().toISOString() });
      await fs.writeFile(BACKUP_FILE, JSON.stringify(leads, null, 2) + "\n", "utf8");
    } catch (err) {
      console.error("Failed to write registration backup", err);
    }
  });
  return writeQueue;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = clean(body.name);
    const email = clean(body.email);
    const phone = clean(body.phone);
    const occupation = clean(body.occupation);
    const experience = clean(body.experience);
    const city = clean(body.city);
    const state = clean(body.state);

    if (!name || !email || !phone) {
      return NextResponse.json(
        { message: "Name, contact number and email are required." },
        { status: 400 },
      );
    }
    if (!OCCUPATIONS.includes(occupation) || !EXPERIENCES.includes(experience)) {
      return NextResponse.json(
        { message: "Please answer all required questions." },
        { status: 400 },
      );
    }

    await saveBackup({ name, email, phone, occupation, city, state, experience });

    const res = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ name, email, phone, occupation, city, state, experience }),
      redirect: "follow",
    });

    const text = await res.text();
    let result: { success?: boolean; message?: string } = {};
    try {
      result = JSON.parse(text);
    } catch {
      console.error("Sheet webhook returned non-JSON", res.status, text.slice(0, 200));
    }

    if (!res.ok || !result.success) {
      throw new Error(result.message || `Sheet webhook failed (${res.status})`);
    }

    return NextResponse.json({ message: "Registration saved" });
  } catch (error) {
    console.error("Failed to save registration", error);
    return NextResponse.json(
      { message: "Failed to submit. Please try again later." },
      { status: 500 },
    );
  }
}
