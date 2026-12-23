"use client";

import { useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import ReviewItem from "@/components/admin/ReviewItem";
import { useGetAdminPracticesQuery } from "@/store/api/adminApi";

const TABS = ["pending", "accepted", "rejected"];

const TAB_CONFIG = {
  pending: {
    label: "Pending Review",
    shortLabel: "Pending",
    description: "Practices waiting for your approval",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
    ),
    active:
      "bg-gradient-to-r from-[#445FA0] to-[#25365E] text-white shadow-md shadow-[#445FA0]/20",
    count: "bg-amber-50 text-amber-700 border-amber-100",
  },
  accepted: {
    label: "Accepted",
    shortLabel: "Accepted",
    description: "Successfully approved best practices",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    active:
      "bg-gradient-to-r from-[#445FA0] to-[#25365E] text-white shadow-md shadow-[#445FA0]/20",
    count: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  rejected: {
    label: "Rejected",
    shortLabel: "Rejected",
    description: "Practices that were not approved",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <path d="m8 8 8 8M16 8l-8 8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    active:
      "bg-gradient-to-r from-[#445FA0] to-[#25365E] text-white shadow-md shadow-[#445FA0]/20",
    count: "bg-rose-50 text-rose-700 border-rose-100",
  },
};

export default function ReviewPracticesPage() {
  const [status, setStatus] = useState("pending");

  // Backend paginated response: { success, items, stats, pagination }
  const query = useGetAdminPracticesQuery({
    page: 1,
    limit: 100,
    status,
    category: "all",
    search: "",
  });

  const activeTab = TAB_CONFIG[status];

  const practices = Array.isArray(query.data)
    ? query.data
    : (query.data?.items ?? []);

  return (
    <div className="mx-auto w-full space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Review Practices"
        subtitle="Review submitted best practices and accept or reject them"
      />

      {/* Tabs Section */}
      <div className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mt-1 text-xs text-slate-500">
              Select a status to view and manage submissions
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            {TABS.indexOf(status) + 1} of {TABS.length} categories
          </span>
        </div>

        {/* Status Tabs */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#DCE3F0] bg-[#F1F4FA] p-1.5 sm:inline-flex sm:rounded-xl sm:p-1">
          {TABS.map((t) => {
            const config = TAB_CONFIG[t];
            const selected = status === t;

            return (
              <button
                key={t}
                type="button"
                onClick={() => setStatus(t)}
                aria-pressed={selected}
                className={`
                  group flex min-w-0 items-center justify-center gap-1.5
                  rounded-xl px-2 py-3 text-xs font-semibold
                  transition-all duration-200
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-[#445FA0] focus-visible:ring-offset-2
                  sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm
                  ${
                    selected
                      ? config.active
                      : "bg-transparent text-slate-600 hover:bg-white hover:text-[#445FA0]"
                  }
                `}
              >
                {config.icon}
                <span>{config.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Status Info */}
      <div className="flex flex-col gap-2 rounded-xl border border-[#DCE3F0] bg-white px-4 py-3 shadow-sm transition-shadow duration-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${activeTab.count}`}
          >
            {activeTab.icon}
          </div>

          <div>
            <p className="text-sm font-semibold text-[#25365E]">
              {activeTab.label}
            </p>
            <p className="text-xs text-slate-500">{activeTab.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 pl-12 sm:pl-0">
          <span className="h-1.5 w-1.5 rounded-full bg-[#445FA0]" />
          <span className="text-xs font-medium text-slate-500">
            Live data from database
          </span>
        </div>
      </div>

      {/* Practice List */}
      <div className="min-w-0">
        <QueryState
          query={query}
          isEmpty={!practices.length}
          emptyText={`No ${status} practices.`}
        >
          <div className="space-y-5">
            {practices.map((p, index) => (
              <div
                key={p._id}
                className="animate-in fade-in slide-in-from-bottom-2 duration-300"
                style={{
                  animationDelay: `${Math.min(index * 50, 250)}ms`,
                }}
              >
                <ReviewItem practice={p} />
              </div>
            ))}
          </div>
        </QueryState>
      </div>

      {/* Bottom Note */}
      <div className="flex items-start gap-2 border-t border-[#DCE3F0] pt-4">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="mt-0.5 h-4 w-4 shrink-0 text-[#445FA0]"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" strokeLinecap="round" />
        </svg>

        <p className="text-xs leading-5 text-slate-500">
          Review each submission carefully before making a decision. Approved
          practices become available in the employee feed.
        </p>
      </div>
    </div>
  );
}
