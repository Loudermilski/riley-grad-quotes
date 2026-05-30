import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { movie_title, voter_id } = body;

  if (!movie_title?.trim() || !voter_id?.trim()) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  try {
    await sql`
      INSERT INTO movie_votes (movie_title, voter_id)
      VALUES (${movie_title.trim()}, ${voter_id.trim()})
    `;
    return NextResponse.json({ voted: true });
  } catch {
    // unique constraint violation — already voted
    return NextResponse.json({ voted: false, already: true });
  }
}
