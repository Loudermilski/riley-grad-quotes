"use client";

import { useState, useRef } from "react";

type FormType = "quote" | "movie" | "congrats" | "memory";

interface Props {
  onSubmitted: () => void;
}

const TYPE_CONFIG = {
  quote: { label: "Movie Quote", emoji: "🎬", placeholder: "Share your favorite movie quote..." },
  movie: { label: "Favorite Movie", emoji: "🎥", placeholder: "What's your all-time favorite movie?" },
  congrats: { label: "Congratulations", emoji: "🎓", placeholder: "Share your congrats for Riley..." },
  memory: { label: "A Memory", emoji: "💛", placeholder: "Share a favorite memory with Riley..." },
};

export default function SubmissionForm({ onSubmitted }: Props) {
  const [type, setType] = useState<FormType>("quote");
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [movieTitle, setMovieTitle] = useState("");
  const [characterName, setCharacterName] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, content, movie_title: movieTitle, character_name: characterName, is_private: isPrivate }),
      });

      if (res.ok) {
        // Confetti
        const confetti = (await import("canvas-confetti")).default;
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#f5c518", "#ff6b6b", "#a78bfa", "#34d399", "#60a5fa"],
        });

        setSuccess(true);
        setContent("");
        setMovieTitle("");
        setCharacterName("");
        setName("");
        setIsPrivate(false);
        onSubmitted();
        setTimeout(() => setSuccess(false), 4000);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div ref={formRef} className="bg-gray-900/80 border border-yellow-500/30 rounded-2xl p-6 backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-yellow-400 mb-1 font-serif">Leave Your Mark</h2>
      <p className="text-gray-400 text-sm mb-5">Share something for Riley's big day</p>

      {success && (
        <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-yellow-300 text-sm font-medium animate-pulse">
          ✨ Submitted! Thank you for the love!
        </div>
      )}

      {/* Type selector */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        {(Object.entries(TYPE_CONFIG) as [FormType, typeof TYPE_CONFIG.quote][]).map(([key, cfg]) => (
          <button
            key={key}
            type="button"
            onClick={() => setType(key)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              type === key
                ? "bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/30"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200"
            }`}
          >
            <span>{cfg.emoji}</span>
            <span>{cfg.label}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs text-gray-400 mb-1.5 font-medium uppercase tracking-wide">
            Your Name <span className="text-gray-600 normal-case">(optional but encouraged!)</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name..."
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors text-sm"
          />
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1.5 font-medium uppercase tracking-wide">
            {TYPE_CONFIG[type].label}
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={TYPE_CONFIG[type].placeholder}
            required
            rows={3}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors text-sm resize-none"
          />
        </div>

        {(type === "quote" || type === "movie") && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-medium uppercase tracking-wide">Movie Title</label>
              <input
                type="text"
                value={movieTitle}
                onChange={(e) => setMovieTitle(e.target.value)}
                placeholder="Movie name..."
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors text-sm"
              />
            </div>
            {type === "quote" && (
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-medium uppercase tracking-wide">Character</label>
                <input
                  type="text"
                  value={characterName}
                  onChange={(e) => setCharacterName(e.target.value)}
                  placeholder="Who said it..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors text-sm"
                />
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <div
              onClick={() => setIsPrivate(!isPrivate)}
              className={`w-10 h-5 rounded-full transition-colors relative ${isPrivate ? "bg-purple-500" : "bg-gray-700"}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${isPrivate ? "translate-x-5" : "translate-x-0.5"}`} />
            </div>
            <span className="text-sm text-gray-400 group-hover:text-gray-300">
              {isPrivate ? "🔒 Private — Riley only" : "🌍 Public — everyone sees this"}
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting || !content.trim()}
            className="px-6 py-2.5 bg-yellow-500 hover:bg-yellow-400 disabled:opacity-40 disabled:cursor-not-allowed text-gray-900 font-bold rounded-xl transition-all text-sm shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50"
          >
            {submitting ? "Sending..." : "Submit ✨"}
          </button>
        </div>
      </form>
    </div>
  );
}
