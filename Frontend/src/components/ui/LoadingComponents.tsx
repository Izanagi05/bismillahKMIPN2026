/**
 * PageLoader – full-screen animated spinner shown during page-level loading.
 * Usage: show this while waiting for initial data (e.g. auth check, dashboard load).
 */
export function PageLoader({ message = "Memuat halaman..." }: { message?: string }) {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex flex-col items-center gap-4">
        {/* Animated logo mark */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-2xl bg-[#1E3A8A]/10 animate-pulse" />
          <div className="absolute inset-2 rounded-xl bg-[#1E3A8A] flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 3L20 7V17L12 21L4 17V7L12 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M12 3V21M4 7L20 17M20 7L4 17" stroke="white" strokeWidth="1.5" opacity="0.4" />
            </svg>
          </div>
          {/* Orbit ring */}
          <div className="absolute inset-0 border-2 border-transparent border-t-[#2563EB] rounded-2xl animate-spin" style={{ animationDuration: '1s' }} />
        </div>

        <div className="text-center">
          <p className="text-sm font-medium text-gray-700">{message}</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"
                style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.3; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/**
 * TableSkeleton – placeholder rows shown while fetching list data.
 */
export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4 px-5 py-4 bg-white rounded-xl border border-gray-50">
          <div className="skeleton w-10 h-10 rounded-xl shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3.5 rounded-md" style={{ width: `${50 + ((r * 17) % 30)}%` }} />
            <div className="skeleton h-3 rounded-md" style={{ width: `${30 + ((r * 13) % 25)}%` }} />
          </div>
          {Array.from({ length: cols - 2 }).map((_, c) => (
            <div key={c} className="skeleton h-3.5 rounded-md shrink-0" style={{ width: `${50 + c * 10}px` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * CardSkeleton – placeholder card grid while fetching.
 */
export function CardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="skeleton h-44 w-full rounded-none" />
          <div className="p-4 space-y-2.5">
            <div className="skeleton h-4 rounded-md w-3/4" />
            <div className="skeleton h-3 rounded-md w-full" />
            <div className="skeleton h-3 rounded-md w-2/3" />
            <div className="flex gap-2 pt-1">
              <div className="skeleton h-6 rounded-full w-16" />
              <div className="skeleton h-6 rounded-full w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * StatSkeleton – placeholder for KPI/stat cards.
 */
export function StatSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={`grid grid-cols-${count} gap-4`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4">
          <div className="skeleton w-12 h-12 rounded-xl shrink-0" />
          <div className="space-y-2 flex-1">
            <div className="skeleton h-7 rounded-md w-12" />
            <div className="skeleton h-3 rounded-md w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * InlineSpinner – small spinner for use inside buttons / form submissions.
 */
export function InlineSpinner({ className = "" }: { className?: string }) {
  return <div className={`inline-loader ${className}`} />;
}

/**
 * OverlaySpinner – semi-transparent full-screen overlay.
 * Use sparingly (e.g. during form submit that blocks navigation).
 */
export function OverlaySpinner({ message }: { message?: string }) {
  return (
    <div className="spinner-overlay">
      <div className="flex flex-col items-center gap-3">
        <div className="spinner-ring" />
        {message && <p className="text-sm text-gray-600 font-medium">{message}</p>}
      </div>
    </div>
  );
}
