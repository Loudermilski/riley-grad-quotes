"use client";

import type { Submission } from "@/lib/db";

const TYPE_STYLE = {
  quote: { bg: "bg-blue-900/30", border: "border-blue-500/30", badge: "bg-blue-500/20 text-blue-300", label: "Movie Quote", icon: "🎬" },
  movie: { bg: "bg-yellow-900/20", border: "border-yellow-500/30", badge: "bg-yellow-500/20 text-yellow-300", label: "Favorite Movie", icon: "🎥" },
  congrats: { bg: "bg-green-900/20", border: "border-green-500/30", badge: "bg-green-500/20 text-green-300", label: "Congrats!", icon: "🎓" },
  memory: { bg: "bg-purple-900/20", border: "border-purple-500/30", badge: "bg-purple-500/20 text-purple-300", label: "Memory", icon: "💛" },
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface Props {
  submissions: Submission[];
  showPrivate?: boolean;
}

export default function SubmissionFeed({ submissions, showPrivate }: Props) {
  if (submissions.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <div className="text-5xl mb-3">🎬</div>
        <p className="text-lg">Be the first to leave a message for Riley!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {submissions.map((s) => {
        const style = TYPE_STYLE[s.type];
        return (
          <div
            key={s.id}
            className={`${style.bg} border ${style.border} rounded-2xl p-5 transition-all hover:scale-[1.01] hover:shadow-lg`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${style.badge}`}>
                  {style.icon} {style.label}
                </span>
                {s.is_private && showPrivate && (
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-purple-900/50 text-purple-300">
                    🔒 Private
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-500 flex-shrink-0">{timeAgo(s.created_at)}</span>
            </div>

            {s.type === "quote" ? (
              <blockquote className="text-gray-100 text-base italic leading-relaxed mb-2">
                &ldquo;{s.content}&rdquo;
              </blockquote>
            ) : (
              <p className="text-gray-100 text-base leading-relaxed mb-2">{s.content}</p>
            )}

            {(s.movie_title || s.character_name) && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                {s.character_name && <span className="text-gray-300">— {s.character_name}</span>}
                {s.movie_title && (
                  <span className="text-yellow-500/80 font-medium">
                    {s.character_name ? "in " : ""}
                    <em>{s.movie_title}</em>
                  </span>
                )}
              </div>
            )}

            <div className="mt-3 pt-3 border-t border-white/5 text-sm text-gray-400">
              {s.name ? (
                <span className="text-gray-300 font-medium">{s.name}</span>
              ) : (
                <span className="text-gray-600 italic">Anonymous</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
