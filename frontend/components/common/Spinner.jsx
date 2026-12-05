"use client";

export default function Spinner({ label = "Loading…" }) {
  return (
    <div className="relative flex min-h-[180px] w-full flex-col items-center justify-center overflow-hidden px-4 py-10">
      {/* Background glow */}
      <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-emerald-100/60 blur-3xl" />

      {/* Loader */}
      <div className="relative flex h-16 w-16 items-center justify-center">
        {/* Outer rotating ring */}
        <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-emerald-500 border-r-teal-400" />

        {/* Inner rotating ring */}
        <span className="absolute inset-[7px] animate-[spin_1.8s_linear_infinite_reverse] rounded-full border-2 border-emerald-100 border-b-emerald-500 border-l-teal-400" />

        {/* Center glow */}
        <span className="absolute h-5 w-5 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.55)]" />

        {/* Center dot */}
        <span className="relative h-2 w-2 rounded-full bg-white" />
      </div>

      {/* Loading text */}
      <div className="relative mt-6 flex flex-col items-center gap-2">
        <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-base">
          {label}
        </p>

        {/* Animated dots */}
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-400 [animation-delay:300ms]" />
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="mt-5 h-1 w-20 overflow-hidden rounded-full bg-emerald-100">
        <div className="h-full w-1/2 animate-[slide_1.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
      </div>

      {/* Custom animation */}
      <style jsx>{`
        @keyframes slide {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .relative span,
          .relative div {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
