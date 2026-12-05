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

  const handleLogout = async () => {
    await run(logout(), "Logged out");
    dispatch(baseApi.util.resetApiState());
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 shadow-[0_4px_20px_rgba(15,23,42,0.03)] backdrop-blur-2xl">
      <div className="flex min-h-[76px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Mobile Menu */}
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open navigation menu"
          className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95 lg:hidden"
        >
          <svg
            className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        {/* Greeting & Date */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              {greeting()}, {firstName}
            </h1>

            <span className="hidden text-lg sm:inline-block" aria-hidden="true">
              👋
            </span>
          </div>

          <div className="mt-1 flex items-center gap-2">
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

            <p className="truncate text-[11px] font-medium tracking-wide text-slate-500 sm:text-xs">
              {today}
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {/* Role Badge */}
          <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 px-3.5 py-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]" />
            <span className="text-xs font-bold capitalize tracking-wide text-emerald-800">
              {me?.role || "User"}
            </span>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-2.5 border-l border-slate-200 pl-3 sm:pl-4">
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
              <p className="max-w-[130px] truncate text-xs font-bold text-slate-800">
                {me?.name || "User"}
              </p>
              <p className="mt-0.5 text-[10px] font-medium capitalize text-slate-500">
                {me?.role || "Member"}
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoading}
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:text-sm"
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
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />
    </header>
  );
}
