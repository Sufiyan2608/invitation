import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// Helper to generate a 5-character alphanumeric ID
function generateId(length = 5) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function GET() {
  const client = await clientPromise;
  const db = client.db();
  const guests = await db.collection("guests").find({}).toArray();
  // Remove _id from each guest
  const guestsWithoutId = guests.map(guest => {
    const { _id, ...rest } = guest;
    return rest;
  });
  return NextResponse.json({ guests: guestsWithoutId });
}

export async function POST(request: NextRequest) {
  try {
    let { name, mobile_no, address } = await request.json();

    if (!name || !mobile_no || !address) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Ensure mobile_no starts with +91
    if (!mobile_no.startsWith('+91')) {
      mobile_no = '+91' + mobile_no.replace(/^\+91/, '');
    }

    const client = await clientPromise;
    const db = client.db();

    // Check for duplicate mobile_no
    const existingMobile = await db.collection("guests").findOne({ mobile_no });
    if (existingMobile) {
      return NextResponse.json({ error: 'Guest with this mobile number already exists' }, { status: 409 });
    }

    // Generate unique 5-character alphanumeric id
    let id;
    let exists = true;
    while (exists) {
      id = generateId();
      const found = await db.collection("guests").findOne({ id });
      exists = found !== null;
    }

    const newGuest = { id, name, mobile_no, address };
    await db.collection("guests").insertOne(newGuest);

    // Do not return _id in the response
    return NextResponse.json({ guest: newGuest }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}