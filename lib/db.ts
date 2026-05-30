import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.DATABASE_URL!);

export async function initDB() {
  await sql`
    CREATE TABLE IF NOT EXISTS submissions (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255),
      type VARCHAR(20) NOT NULL CHECK (type IN ('quote', 'movie', 'congrats', 'memory')),
      content TEXT NOT NULL,
      movie_title VARCHAR(255),
      character_name VARCHAR(255),
      is_private BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS movie_votes (
      id SERIAL PRIMARY KEY,
      movie_title VARCHAR(255) NOT NULL,
      voter_id VARCHAR(128) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE(movie_title, voter_id)
    )
  `;
}

export type Submission = {
  id: number;
  name: string | null;
  type: "quote" | "movie" | "congrats" | "memory";
  content: string;
  movie_title: string | null;
  character_name: string | null;
  is_private: boolean;
  created_at: string;
};

export type MovieEntry = {
  movie_title: string;
  mention_count: number;
  votes: number;
  total_score: number;
};
