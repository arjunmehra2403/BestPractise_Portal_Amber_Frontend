"use client";

// Universal loader
// Usage: <Spinner />  |  <Spinner label="Fetching practices…" sublabel="Please wait a moment" />
export default function Spinner({ label = "Loading…", sublabel }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative flex min-h-[180px] w-full flex-col items-center justify-center overflow-hidden px-4 py-10"
    >
      <style>{`
        @keyframes spn-rotate {
          to { transform: rotate(360deg); }
        }
        @keyframes spn-rotate-rev {
          to { transform: rotate(-360deg); }
        }
        @keyframes spn-ripple {
          0% { transform: scale(1); opacity: 0.55; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes spn-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes spn-bar {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(260%); }
        }
        @keyframes spn-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes spn-fade-up {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: none; }
        }

        .spn-arc {
          animation: spn-rotate 1.15s linear infinite;
          background: conic-gradient(
            from 0deg,
            rgba(16, 185, 129, 0) 0%,
            rgba(20, 184, 166, 0.55) 55%,
            #10b981 100%
          );
          -webkit-mask: radial-gradient(
            farthest-side,
            transparent calc(100% - 4px),
            #000 calc(100% - 3.5px)
          );
          mask: radial-gradient(
            farthest-side,
            transparent calc(100% - 4px),
            #000 calc(100% - 3.5px)
          );
        }
        .spn-head {
          animation: spn-rotate 1.15s linear infinite;
        }
        .spn-dashed {
          animation: spn-rotate-rev 9s linear infinite;
        }
        .spn-ripple {
          animation: spn-ripple 1.8s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
        }
        .spn-core {
          animation: spn-breathe 1.8s ease-in-out infinite;
        }
        .spn-bar {
          animation: spn-bar 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .spn-text {
          background-image: linear-gradient(
            100deg,
            #334155 35%,
            #10b981 50%,
            #334155 65%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: spn-shimmer 2.6s linear infinite;
        }
        .spn-enter {
          animation: spn-fade-up 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .spn-arc,
          .spn-head,
          .spn-dashed,
          .spn-ripple,
          .spn-core,
          .spn-bar,
          .spn-text,
          .spn-enter {
            animation: none !important;
          }
          .spn-text {
            color: #334155;
            background: none;
          }
        }
      `}</style>

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-40 w-40 rounded-full bg-gradient-to-br from-emerald-100/70 via-teal-50/60 to-transparent blur-3xl"
      />

      {/* Loader */}
      <div className="spn-enter relative flex h-[68px] w-[68px] items-center justify-center">
        {/* Soft outer halo */}
        <span
          aria-hidden="true"
          className="absolute -inset-2 rounded-full bg-emerald-400/10 blur-md"
        />

        {/* Track */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-[3px] border-emerald-100/90"
        />

        {/* Gradient arc */}
        <span
          aria-hidden="true"
          className="spn-arc absolute inset-0 rounded-full"
        />

        {/* Glowing head dot (rotates with the arc) */}
        <span aria-hidden="true" className="spn-head absolute inset-0">
          <span className="absolute left-1/2 top-[-1px] h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-emerald-500 shadow-[0_0_10px_2px_rgba(16,185,129,0.55)]" />
        </span>

        {/* Slow reverse dashed ring */}
        <span
          aria-hidden="true"
          className="spn-dashed absolute inset-[11px] rounded-full border border-dashed border-emerald-300/70"
        />

        {/* Core with ripple */}
        <span className="relative flex h-7 w-7 items-center justify-center">
          <span
            aria-hidden="true"
            className="spn-ripple absolute inset-0 rounded-full bg-emerald-400/40"
          />
          <span className="spn-core relative grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 shadow-[0_6px_16px_-4px_rgba(16,185,129,0.7)] ring-1 ring-white/50">
            <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/35 to-transparent" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white shadow-sm" />
          </span>
        </span>
      </div>

      {/* Text */}
      <div
        className="spn-enter relative mt-7 flex flex-col items-center gap-1"
        style={{ animationDelay: "0.1s" }}
      >
        <p className="spn-text text-sm font-semibold tracking-wide sm:text-[15px]">
          {label}
        </p>
        {sublabel && (
          <p className="text-xs font-medium text-slate-400">{sublabel}</p>
        )}
      </div>

      {/* Indeterminate progress bar */}
      <div
        aria-hidden="true"
        className="spn-enter relative mt-5 h-[3px] w-28 overflow-hidden rounded-full bg-slate-200/70"
        style={{ animationDelay: "0.2s" }}
      >
        <span className="spn-bar absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400" />
      </div>

      <span className="sr-only">{label}</span>
    </div>
  );
}
