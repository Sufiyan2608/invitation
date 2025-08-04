import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

interface GuestDoc {
  _id?: unknown; // Mongo object id (ignored)
  id: string;
  name: string;
  mobile_no: string;
  address?: string;
}

// GET /api/guest/whatsapp
// Returns array of { name, mobile_no, link } where link opens WhatsApp chat with
// a pre-filled invitation message that contains the personalised invitation URL.
export async function GET() {
  const client = await clientPromise;
  const db = client.db();

  // Fetch all guests
  const guests = await db.collection<GuestDoc>("guests").find({}).toArray();

  // Transform each guest into the desired shape
  const formatted = guests.map((guest) => {
    // Destructure to exclude the Mongo _id field
    const { id, name, mobile_no } = guest;

    // wa.me expects phone in international format without the leading +
    const phoneForWa = mobile_no.startsWith("+") ? mobile_no.slice(1) : mobile_no;

    // Personalised invitation link
    const inviteUrl = `https://sufiyan-invitation.vercel.app/${id}`;

    // Prefilled message (URL-encoded)
    const rawMessage = `Assalamu Alaikum ${name}!\n\nWith the blessings of Allah ﷻ, we are delighted to invite you to our wedding celebration.\n\nYour presence would mean a lot to us on this special occasion. 💍✨\n\nPlease find your invitation here:\n👉 ${inviteUrl}\n\nWe hope to celebrate with you, insha’Allah!\n\nDuaon ke saath,\nSufiyan Shaikh`;
    const message = encodeURIComponent(rawMessage);

    // Final WhatsApp link
    const link = `https://wa.me/${phoneForWa}?text=${message}`;

    return { name, mobile_no, link, id };
  });

  return NextResponse.json({ guests: formatted });
} 