"use client";

import { useState, useEffect, useCallback } from "react";
import type { Submission } from "@/lib/db";
import SubmissionForm from "./SubmissionForm";
import SubmissionFeed from "./SubmissionFeed";
import MovieSidebar from "./MovieSidebar";
import { FilmReelSVG, CameraIconSVG } from "./FilmStrip";

interface Props {
  isRiley?: boolean;
}

export default function GradPage({ isRiley = false }: Props) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadSubmissions = useCallback(async () => {
    const url = isRiley ? "/api/submissions?riley=true" : "/api/submissions";
    const res = await fetch(url);
    if (res.ok) setSubmissions(await res.json());
    setLoading(false);
  }, [isRiley]);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  function handleSubmitted() {
    loadSubmissions();
    setRefreshKey((k) => k + 1);
  }

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      {/* Animated film strip top */}
      <div className="w-full bg-gray-950 border-b border-gray-800 py-1.5 overflow-hidden">
        <div className="flex gap-3 animate-[scroll_20s_linear_infinite]">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-8 h-5 bg-gray-800 rounded-sm border border-gray-700" />
          ))}
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FilmReelSVG className="absolute -left-8 top-8 w-40 h-40 opacity-10 animate-[spin_30s_linear_infinite]" />
          <FilmReelSVG className="absolute right-4 top-4 w-28 h-28 opacity-10 animate-[spin_20s_linear_infinite_reverse]" />
          <FilmReelSVG className="absolute left-1/4 -bottom-10 w-36 h-36 opacity-5 animate-[spin_25s_linear_infinite]" />
          <CameraIconSVG className="absolute right-8 bottom-4 w-48 h-32 opacity-10" />
          <CameraIconSVG className="absolute left-2 bottom-2 w-32 h-20 opacity-10 scale-x-[-1]" />
          {/* Star burst */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 pt-14 pb-12 text-center">
          {isRiley && (
            <div className="inline-block mb-4 px-4 py-1.5 bg-purple-900/60 border border-purple-500/50 rounded-full text-purple-300 text-sm font-medium">
              🎀 Riley&apos;s Private View — all messages including private ones
            </div>
          )}

          <div className="flex justify-center gap-3 mb-4">
            <span className="text-4xl">🎓</span>
            <span className="text-4xl">⭐</span>
            <span className="text-4xl">🎬</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-3">
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Congratulations
            </span>
          </h1>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            Riley Loudermilk
          </h2>

          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-5" />

          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-2">
            Abeka Christian Academy &nbsp;·&nbsp; Class of 2026
          </p>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            The credits are rolling on one great chapter — and the sequel looks even better.
            <br />
            <span className="text-yellow-400/80 italic">&ldquo;The stuff that dreams are made of.&rdquo;</span>
            <span className="text-gray-600 text-sm"> — The Maltese Falcon</span>
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-gray-500">
            <span className="px-3 py-1 bg-gray-800/60 rounded-full">🎬 Drop a movie quote</span>
            <span className="px-3 py-1 bg-gray-800/60 rounded-full">🎥 Name your fav film</span>
            <span className="px-3 py-1 bg-gray-800/60 rounded-full">🎓 Share congrats</span>
            <span className="px-3 py-1 bg-gray-800/60 rounded-full">💛 Leave a memory</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left col: form + feed */}
          <div className="lg:col-span-2 space-y-8">
            <SubmissionForm onSubmitted={handleSubmitted} />

            <div>
              <h2 className="text-xl font-bold text-gray-300 mb-4 flex items-center gap-2">
                <span>Messages for Riley</span>
                {!loading && (
                  <span className="text-sm font-normal text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">
                    {submissions.filter((s) => isRiley || !s.is_private).length}
                  </span>
                )}
              </h2>
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-28 bg-gray-800/50 rounded-2xl animate-pulse" />
                  ))}
                </div>
              ) : (
                <SubmissionFeed submissions={submissions} showPrivate={isRiley} />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <MovieSidebar refreshKey={refreshKey} />

            {/* Decorative film reel */}
            <div className="mt-6 flex justify-center">
              <FilmReelSVG className="w-24 h-24 opacity-30 animate-[spin_15s_linear_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* Film strip bottom */}
      <div className="w-full bg-gray-950 border-t border-gray-800 py-1.5 overflow-hidden mt-10">
        <div className="flex gap-3 animate-[scroll-reverse_20s_linear_infinite]">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-8 h-5 bg-gray-800 rounded-sm border border-gray-700" />
          ))}
        </div>
      </div>

      <div className="text-center py-4 text-gray-700 text-xs">
        Made with 💛 for Riley · Abeka Christian Academy · Class of 2026
      </div>
    </div>
  );
}
