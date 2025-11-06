import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// Helper: generate unique 5-character alphanumeric id
const generateId = (length = 5) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
};

interface GuestDoc {
  _id?: ObjectId;
  id: string;
  name: string;
  mobile_no: string;
  address?: string;
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    if (!Array.isArray(payload) || payload.length === 0) {
      return NextResponse.json({ error: "Request body must be a non-empty array" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection<GuestDoc>("guests");

    // NORMALISE, DEDUP -------------------------------------------------------
    const seenMobile = new Set<string>();
    const docs = [] as GuestDoc[];

    for (const item of payload) {
      // Pick name: guestName without trailing comma, else name field.
      const rawName = (item.guestName ?? item.name ?? "").toString();
      const name = rawName.replace(/,$/, "").trim();

      // Pick contact and ensure +91 prefix
      let mobile_no = (item.contact ?? "").toString().replace(/\s+/g, "");

      // Skip entries with incomplete phone numbers (just +91 without actual number)
      if (mobile_no === "+91" || mobile_no.length < 13) {
        console.log(`Skipping incomplete phone number for ${name}: ${mobile_no}`);
        continue;
      }

      if (!mobile_no.startsWith("+91")) {
        mobile_no = "+91" + mobile_no.replace(/^\+?91/, "");
      }

      // Skip duplicates within the same payload
      if (seenMobile.has(mobile_no)) continue;
      seenMobile.add(mobile_no);

      // Guarantee unique 5-char id
      let id: string;
      do {
        id = generateId();
      } while (await collection.findOne({ id }));

      docs.push({ id, name, mobile_no, address: item.address ?? "" });
    }

    // Filter duplicates that already exist in DB based on mobile_no --------------
    const existing = await collection.find({ mobile_no: { $in: docs.map((d) => d.mobile_no) } }).toArray();
    const existingSet = new Set(existing.map((e) => e.mobile_no));
    const freshDocs = docs.filter((d) => !existingSet.has(d.mobile_no));

    if (freshDocs.length > 0) {
      await collection.insertMany(freshDocs);
    }

    return NextResponse.json({ inserted: freshDocs.length, skipped: docs.length - freshDocs.length, guests: freshDocs }, { status: 201 });
  } catch (err) {
    console.error("/api/guest/bulk POST error", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
} 