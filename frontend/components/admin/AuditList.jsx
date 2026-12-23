"use client";

import { formatDateTime } from "@/lib/utils";

const TONE = {
  BP_ACCEPTED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  BP_ADOPTED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  USER_ENABLED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",

  BP_REJECTED: "bg-rose-50 text-rose-700 ring-rose-600/20",
  USER_DISABLED: "bg-rose-50 text-rose-700 ring-rose-600/20",

  BP_SUBMITTED: "bg-amber-50 text-amber-700 ring-amber-600/20",
  USER_PASSWORD_RESET: "bg-amber-50 text-amber-700 ring-amber-600/20",

  USER_CREATED: "bg-[#EEF2FA] text-[#445fa0] ring-[#445fa0]/20",
  LOGIN: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

const ICON = {
  BP_ACCEPTED: "✓",
  BP_ADOPTED: "↗",
  USER_ENABLED: "✓",
  BP_REJECTED: "×",
  USER_DISABLED: "−",
  BP_SUBMITTED: "+",
  USER_PASSWORD_RESET: "↻",
  USER_CREATED: "+",
  LOGIN: "↪",
};

const LABEL = {
  BP_ACCEPTED: "Practice Accepted",
  BP_ADOPTED: "Practice Adopted",
  USER_ENABLED: "User Enabled",
  BP_REJECTED: "Practice Rejected",
  USER_DISABLED: "User Disabled",
  BP_SUBMITTED: "Practice Submitted",
  USER_PASSWORD_RESET: "Password Reset",
  USER_CREATED: "User Created",
  LOGIN: "User Login",
};

export default function AuditList({ logs = [] }) {
  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#2c3f6f] via-[#445fa0] to-[#526fb6] text-white shadow-md shadow-[#445fa0]/20">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path d="M12 8v4l2.5 2.5" strokeLinecap="round" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#25365e]">
                Activity Logs
              </h2>
              <p className="text-xs text-slate-500">
                Monitor recent activities and system events
              </p>
            </div>
          </div>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#445fa0]/20 bg-[#EEF2FA] px-3 py-1.5 text-xs font-semibold text-[#445fa0]">
          <span className="h-2 w-2 rounded-full bg-[#445fa0]" />
          {logs.length} Recent Activities
        </div>
      </div>

      {/* Retention notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#445fa0]/15 bg-[#EEF2FA]/70 p-4">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#445fa0] shadow-sm">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
          >
            <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
            <circle cx="12" cy="12" r="9" />
          </svg>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#25365e]">
            Automatic Log Retention Policy
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Activity logs are automatically deleted after 30 days. Only logs
            older than 30 days are removed. User accounts, practices, adoption
            records and uploaded documents remain unaffected.
          </p>
        </div>
      </div>

      {/* Activity List */}
      <div className="overflow-hidden rounded-2xl border border-[#445fa0]/15 bg-white shadow-sm transition duration-200 hover:shadow-md hover:shadow-[#445fa0]/5">
        <div className="flex items-center justify-between border-b border-[#445fa0]/10 px-4 py-4 sm:px-5">
          <div>
            <h3 className="text-sm font-bold text-[#25365e]">
              Recent Activity
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Latest recorded system events
            </p>
          </div>

          <span className="rounded-lg border border-[#445fa0]/15 bg-[#EEF2FA] px-2.5 py-1 text-xs font-semibold text-[#445fa0]">
            {logs.length} Records
          </span>
        </div>

        {logs.length > 0 ? (
          <div className="divide-y divide-[#445fa0]/10">
            {logs.map((a, index) => (
              <div
                key={a._id}
                className="group flex flex-col gap-3 p-4 transition-colors duration-200 hover:bg-[#F7F9FC] sm:flex-row sm:items-center sm:px-5"
              >
                {/* Activity Icon */}
                <div className="flex shrink-0 items-center gap-3">
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-xl text-lg font-bold ring-1 ring-inset transition duration-200 group-hover:scale-105 ${
                      TONE[a.action] ||
                      "bg-slate-100 text-slate-600 ring-slate-500/20"
                    }`}
                  >
                    {ICON[a.action] || "•"}
                  </div>

                  <div className="min-w-0 sm:hidden">
                    <p className="truncate text-sm font-semibold text-[#25365e]">
                      {LABEL[a.action] || a.action.replaceAll("_", " ")}
                    </p>
                    <p className="text-xs text-slate-500">
                      {a.actor?.name || "System"}
                    </p>
                  </div>
                </div>

                {/* Activity Details */}
                <div className="min-w-0 flex-1">
                  <div className="hidden items-center gap-2 sm:flex">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${
                        TONE[a.action] ||
                        "bg-slate-100 text-slate-600 ring-slate-500/20"
                      }`}
                    >
                      {LABEL[a.action] || a.action.replaceAll("_", " ")}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-sm font-semibold text-[#25365e]">
                    {a.target || "No target specified"}
                  </p>

                  {a.meta?.reason && (
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                      Reason: {a.meta.reason}
                    </p>
                  )}
                </div>

                {/* Actor */}
                <div className="hidden min-w-28 sm:block">
                  <p className="text-xs text-slate-400">Performed by</p>
                  <p className="mt-1 truncate text-sm font-semibold text-[#25365e]">
                    {a.actor?.name || "System"}
                  </p>
                </div>

                {/* Timestamp */}
                <div className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-slate-500 sm:min-w-36 sm:justify-end">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-3.5 w-3.5 text-[#445fa0]"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" />
                  </svg>
                  <span>{formatDateTime(a.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#445fa0]/15 bg-[#EEF2FA] text-[#445fa0]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-7 w-7"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4l2.5 2" strokeLinecap="round" />
              </svg>
            </div>

            <h3 className="mt-4 text-sm font-bold text-[#25365e]">
              No activity logs yet
            </h3>
            <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
              System activities will appear here as users interact with the
              platform.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#445fa0]/10 bg-[#F7F9FC] px-4 py-3 sm:px-5">
          <p className="text-[11px] font-medium text-slate-500">
            Showing {logs.length} available records
          </p>

          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-3.5 w-3.5"
            >
              <path
                d="M5 12l4 4L19 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            30-day retention enabled
          </div>
        </div>
      </div>
    </section>
  );
}
