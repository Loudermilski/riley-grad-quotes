import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  // Aggregate all movie mentions from submissions + votes count
  const rows = await sql`
    SELECT
      LOWER(TRIM(movie_title)) AS normalized,
      MAX(movie_title) AS movie_title,
      COUNT(DISTINCT s.id)::int AS mention_count,
      COALESCE(SUM(v.vote_count), 0)::int AS votes,
      (COUNT(DISTINCT s.id) + COALESCE(SUM(v.vote_count), 0))::int AS total_score
    FROM submissions s
    LEFT JOIN (
      SELECT LOWER(TRIM(movie_title)) AS norm_title, COUNT(*)::int AS vote_count
      FROM movie_votes
      GROUP BY LOWER(TRIM(movie_title))
    ) v ON LOWER(TRIM(s.movie_title)) = v.norm_title
    WHERE s.movie_title IS NOT NULL AND s.movie_title != '' AND s.is_private = FALSE
    GROUP BY LOWER(TRIM(movie_title))
    ORDER BY total_score DESC, mention_count DESC
    LIMIT 20
  `;

  return NextResponse.json(rows);
}
