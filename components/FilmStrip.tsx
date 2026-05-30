"use client";

export function FilmStripTop() {
  const holes = Array.from({ length: 20 });
  return (
    <div className="w-full bg-gray-900 flex items-center py-1 overflow-hidden">
      <div className="flex gap-2 animate-scroll">
        {[...holes, ...holes].map((_, i) => (
          <div key={i} className="flex-shrink-0 flex gap-2 items-center">
            <div className="w-6 h-4 bg-gray-700 rounded-sm border border-gray-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FilmStripBottom() {
  const holes = Array.from({ length: 20 });
  return (
    <div className="w-full bg-gray-900 flex items-center py-1 overflow-hidden">
      <div className="flex gap-2 animate-scroll-reverse">
        {[...holes, ...holes].map((_, i) => (
          <div key={i} className="flex-shrink-0 flex gap-2 items-center">
            <div className="w-6 h-4 bg-gray-700 rounded-sm border border-gray-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FilmReelSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" stroke="#f5c518" strokeWidth="4" fill="#1a1a2e" />
      <circle cx="50" cy="50" r="30" stroke="#f5c518" strokeWidth="2" fill="none" />
      <circle cx="50" cy="50" r="8" fill="#f5c518" />
      {/* Spokes */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 50 + 10 * Math.cos(rad);
        const y1 = 50 + 10 * Math.sin(rad);
        const x2 = 50 + 28 * Math.cos(rad);
        const y2 = 50 + 28 * Math.sin(rad);
        return (
          <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f5c518" strokeWidth="8" strokeLinecap="round" />
        );
      })}
      {/* Outer holes */}
      {[30, 90, 150, 210, 270, 330].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 50 + 38 * Math.cos(rad);
        const cy = 50 + 38 * Math.sin(rad);
        return <circle key={angle} cx={cx} cy={cy} r="5" fill="#0a0a1a" stroke="#f5c518" strokeWidth="1.5" />;
      })}
    </svg>
  );
}

export function CameraIconSVG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Camera body */}
      <rect x="5" y="20" width="80" height="50" rx="6" fill="#2a2a3e" stroke="#f5c518" strokeWidth="2.5" />
      {/* Lens */}
      <circle cx="45" cy="45" r="20" fill="#1a1a2e" stroke="#f5c518" strokeWidth="2.5" />
      <circle cx="45" cy="45" r="12" fill="#0a0a1a" stroke="#f5c51880" strokeWidth="1.5" />
      <circle cx="45" cy="45" r="5" fill="#f5c518" opacity="0.4" />
      {/* Viewfinder */}
      <rect x="70" y="25" width="18" height="12" rx="2" fill="#2a2a3e" stroke="#f5c518" strokeWidth="2" />
      {/* Film reel on side */}
      <rect x="86" y="22" width="28" height="36" rx="4" fill="#1a1a2e" stroke="#f5c518" strokeWidth="2" />
      <circle cx="100" cy="40" r="10" fill="#0a0a1a" stroke="#f5c518" strokeWidth="1.5" />
      <circle cx="100" cy="40" r="3" fill="#f5c518" />
      {[0, 90, 180, 270].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 4 * Math.cos(rad);
        const y1 = 40 + 4 * Math.sin(rad);
        const x2 = 100 + 9 * Math.cos(rad);
        const y2 = 40 + 9 * Math.sin(rad);
        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f5c518" strokeWidth="3" strokeLinecap="round" />;
      })}
      {/* Top bump */}
      <rect x="20" y="12" width="25" height="12" rx="4" fill="#2a2a3e" stroke="#f5c518" strokeWidth="2" />
    </svg>
  );
}
