import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

interface GuestDoc {
  _id?: ObjectId;
  id: string;
  name: string;
  mobile_no: string;    
  address?: string;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!id) {
    return NextResponse.json({ error: "Guest id is required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db();
  const guest = await db.collection<GuestDoc>("guests").findOne({ id });

  if (!guest) {
    return NextResponse.json({ error: "Guest not found" }, { status: 404 });
  }

  // Exclude internal fields before sending to client
  // Never expose Mongo _id or mobile number publicly
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { _id, mobile_no, ...safeGuest } = guest;
  return NextResponse.json({ guest: safeGuest });
} 