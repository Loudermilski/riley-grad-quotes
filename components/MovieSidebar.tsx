"use client";

import { useState, useEffect, useCallback } from "react";
import type { MovieEntry } from "@/lib/db";

function getVoterId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("grad_voter_id");
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("grad_voter_id", id);
  }
  return id;
}

interface Props {
  refreshKey: number;
}

export default function MovieSidebar({ refreshKey }: Props) {
  const [movies, setMovies] = useState<MovieEntry[]>([]);
  const [votedMovies, setVotedMovies] = useState<Set<string>>(new Set());
  const [voting, setVoting] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/movies");
    if (res.ok) setMovies(await res.json());
  }, []);

  useEffect(() => {
    load();
    const voted = localStorage.getItem("grad_voted_movies");
    if (voted) setVotedMovies(new Set(JSON.parse(voted)));
  }, [load, refreshKey]);

  async function vote(movieTitle: string) {
    if (votedMovies.has(movieTitle.toLowerCase()) || voting) return;
    setVoting(movieTitle);
    const voterId = getVoterId();

    const res = await fetch("/api/votes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movie_title: movieTitle, voter_id: voterId }),
    });

    if (res.ok) {
      const newVoted = new Set(votedMovies).add(movieTitle.toLowerCase());
      setVotedMovies(newVoted);
      localStorage.setItem("grad_voted_movies", JSON.stringify([...newVoted]));
      setMovies((prev) =>
        prev.map((m) =>
          m.movie_title === movieTitle ? { ...m, votes: m.votes + 1, total_score: m.total_score + 1 } : m
        )
      );
    }
    setVoting(null);
  }

  return (
    <div className="bg-gray-900/80 border border-yellow-500/30 rounded-2xl p-5 backdrop-blur-sm sticky top-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🎬</span>
        <div>
          <h3 className="text-yellow-400 font-bold text-lg font-serif">Top Movies</h3>
          <p className="text-gray-500 text-xs">Mentioned & voted by guests</p>
        </div>
      </div>

      {movies.length === 0 ? (
        <div className="text-center py-8 text-gray-600">
          <p className="text-sm">No movie mentions yet.</p>
          <p className="text-xs mt-1">Be the first to share one!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {movies.map((m, i) => {
            const hasVoted = votedMovies.has(m.movie_title.toLowerCase());
            const isVoting = voting === m.movie_title;
            const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : null;

            return (
              <div key={m.movie_title} className="flex items-center gap-2 group">
                <div className="flex-shrink-0 w-6 text-center">
                  {medal ? (
                    <span className="text-base">{medal}</span>
                  ) : (
                    <span className="text-xs text-gray-600 font-mono">{i + 1}</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-gray-200 text-sm font-medium truncate" title={m.movie_title}>
                    {m.movie_title}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {m.mention_count} mention{m.mention_count !== 1 ? "s" : ""}
                    {m.votes > 0 && ` · ${m.votes} vote${m.votes !== 1 ? "s" : ""}`}
                  </p>
                </div>

                <button
                  onClick={() => vote(m.movie_title)}
                  disabled={hasVoted || !!voting}
                  title={hasVoted ? "Already voted!" : "Thumbs up!"}
                  className={`flex-shrink-0 flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                    hasVoted
                      ? "bg-yellow-500/20 text-yellow-400 cursor-default"
                      : "bg-gray-800 text-gray-400 hover:bg-yellow-500/20 hover:text-yellow-400 active:scale-95"
                  } ${isVoting ? "animate-pulse" : ""}`}
                >
                  <span className="text-sm">👍</span>
                  <span>{m.votes}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-600 text-center">
        Submit a movie or quote to appear here
      </div>
    </div>
  );
}
