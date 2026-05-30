import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const includePrivate = searchParams.get("riley") === "true";

  const rows = includePrivate
    ? await sql`SELECT * FROM submissions ORDER BY created_at DESC`
    : await sql`SELECT * FROM submissions WHERE is_private = FALSE ORDER BY created_at DESC`;

  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, type, content, movie_title, character_name, is_private } = body;

  if (!type || !content?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const validTypes = ["quote", "movie", "congrats", "memory"];
  if (!validTypes.includes(type)) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  const rows = await sql`
    INSERT INTO submissions (name, type, content, movie_title, character_name, is_private)
    VALUES (
      ${name?.trim() || null},
      ${type},
      ${content.trim()},
      ${movie_title?.trim() || null},
      ${character_name?.trim() || null},
      ${is_private === true}
    )
    RETURNING *
  `;

  return NextResponse.json(rows[0], { status: 201 });
}
