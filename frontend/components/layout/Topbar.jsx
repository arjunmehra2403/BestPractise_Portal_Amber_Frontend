"use client";

import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import Avatar from "@/components/common/Avatar";
import { useLogoutMutation } from "@/store/api/authApi";
import { baseApi } from "@/store/api/baseApi";
import { run } from "@/lib/notify";

const greeting = () => {
  const h = new Date().getHours();

  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

/* Time-of-day icon (replaces the 👋 emoji) */
const periodOf = () => {
  const h = new Date().getHours();

  return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
};

function PeriodIcon({ period }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "h-[18px] w-[18px]",
  };

  if (period === "morning") {
    // Sunrise
    return (
      <svg {...common}>
        <path d="M3 18h18" />
        <path d="M7 18a5 5 0 0 1 10 0" />
        <path d="M12 5v3M4.9 9.9l1.8 1.8M19.1 9.9l-1.8 1.8" />
      </svg>
    );
  }

  if (period === "afternoon") {
    // Full sun
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    );
  }

  // Moon (evening)
  return (
    <svg {...common}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      <path d="M17 4v2M16 5h2" />
    </svg>
  );
}

export default function Topbar({ me, onMenu }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [logout, { isLoading }] = useLogoutMutation();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const firstName = me?.name?.split(" ")[0] || "User";
  const period = periodOf();

  const handleLogout = async () => {
    await run(logout(), "Logged out");
    dispatch(baseApi.util.resetApiState());
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] backdrop-blur-2xl">
      {/* Soft ambient glow behind the bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute -right-20 -top-28 h-56 w-56 rounded-full bg-teal-200/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(16,185,129,0.14) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
            maskImage:
              "linear-gradient(to right, transparent, black 30%, black 70%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 30%, black 70%, transparent)",
          }}
        />
      </div>

      <div className="relative flex min-h-[80px] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open navigation menu"
          className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-slate-600 shadow-sm transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 active:scale-95 lg:hidden"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M4 7h16" />
            <path
              d="M4 12h16"
              className="origin-left scale-x-75 transition-transform duration-200 group-hover:scale-x-100"
            />
            <path
              d="M4 17h16"
              className="origin-left scale-x-50 transition-transform duration-200 group-hover:scale-x-100"
            />
          </svg>
        </button>

        {/* Greeting & Date */}
        <div className="flex min-w-0 flex-1 items-center gap-3.5">
          {/* Time-of-day badge (replaces emoji) */}
          <div
            className="relative hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-500 to-teal-600 text-white shadow-[0_8px_18px_-6px_rgba(16,185,129,0.65)] ring-1 ring-white/40 sm:flex"
            title={`Good ${period}`}
            aria-hidden="true"
          >
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/25 to-transparent" />
            <span className="relative">
              <PeriodIcon period={period} />
            </span>
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold leading-tight tracking-tight text-slate-900 sm:text-xl">
              {greeting()},{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-emerald-600 to-teal-500 bg-clip-text pr-0.5 font-serif italic text-transparent">
                {firstName}
              </span>
            </h1>

            <div className="mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 py-0.5 pl-1.5 pr-2.5 shadow-sm">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>

              <p className="truncate text-[11px] font-semibold tracking-wide text-slate-500 sm:text-xs">
                {today}
              </p>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Role Badge */}
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200/70 bg-gradient-to-r from-emerald-50 to-teal-50 px-3.5 py-2 shadow-sm sm:flex">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-bold capitalize tracking-wide text-emerald-800">
              {me?.role || "User"}
            </span>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white/80 py-1 pl-1 pr-1 shadow-sm transition-shadow duration-200 hover:shadow-md md:pr-4">
            <div className="relative">
              <div className="rounded-full bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 p-[2px] shadow-sm">
                <div className="rounded-full bg-white p-[2px]">
                  <Avatar
                    name={me?.name || "User"}
                    size="h-9 w-9 sm:h-10 sm:w-10"
                  />
                </div>
              </div>

              <span
                className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"
                title="Active"
              />
            </div>

            <div className="hidden min-w-0 md:block">
              <p className="max-w-[130px] truncate text-xs font-bold leading-tight text-slate-800">
                {me?.name || "User"}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold capitalize leading-tight text-emerald-600">
                {me?.role || "Member"}
              </p>
            </div>
          </div>

          {/* Divider */}
          <span
            aria-hidden="true"
            className="hidden h-8 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent sm:block"
          />

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoading}
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-3 text-xs font-bold text-slate-600 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:text-sm"
          >
            {isLoading ? (
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M21 12a9 9 0 0 0-9-9v3a6 6 0 0 1 6 6h3Z"
                />
              </svg>
            ) : (
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>
            )}

            <span className="hidden sm:inline">
              {isLoading ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="relative h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
    </header>
  );
}