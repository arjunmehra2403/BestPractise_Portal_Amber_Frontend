"use client";

import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import StatCard from "@/components/admin/StatCard";
import StatusBadge from "@/components/practice/StatusBadge";

import {
  useGetAdminPracticesQuery,
  useGetUsersQuery,
} from "@/store/api/adminApi";

import { formatDateTime } from "@/lib/utils";

const Svg = ({ d }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const ICON = {
  pending: "M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  accepted: "M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  rejected: "M9 9l6 6M15 9l-6 6M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  users:
    "M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a3.5 3.5 0 00-2.5-3.3M15.5 4.2a3.5 3.5 0 010 6.6",
};

export default function AdminOverviewPage() {
  // Fetch only the latest 5 pending practices
  const practices = useGetAdminPracticesQuery({
    page: 1,
    limit: 5,
    status: "pending",
  });

  const users = useGetUsersQuery();

  // Backend returns global status counts in stats
  const stats = practices.data?.stats;

  const count = (status) => stats?.[status] ?? 0;

  // Backend returns paginated records inside items
  const pending = practices.data?.items ?? [];

  const totalUsers = Array.isArray(users.data) ? users.data.length : 0;

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Best practice portal at a glance"
      />

      {/* Dashboard Statistics */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Svg d={ICON.pending} />}
          label="Pending review"
          value={count("pending")}
          tone="text-amber-600"
          accent="bg-amber-50 text-amber-600"
        />

        <StatCard
          icon={<Svg d={ICON.accepted} />}
          label="Accepted"
          value={count("accepted")}
          tone="text-emerald-600"
          accent="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          icon={<Svg d={ICON.rejected} />}
          label="Rejected"
          value={count("rejected")}
          tone="text-rose-600"
          accent="bg-rose-50 text-rose-600"
        />

        <StatCard
          icon={<Svg d={ICON.users} />}
          label="Total users"
          value={users.isSuccess ? totalUsers : "—"}
          accent="bg-[#F1F4FA] text-[#445FA0]"
        />
      </div>

      {/* Pending Practices Section */}
      <section className="overflow-hidden rounded-2xl border border-[#DCE3F0] bg-white shadow-[0_8px_30px_-18px_rgba(37,54,94,0.25)]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EDF5] bg-gradient-to-r from-[#F1F4FA] via-white to-white px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#445FA0]/10 text-[#445FA0]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>

            <div>
              <h2 className="text-base font-extrabold tracking-tight text-[#25365E] sm:text-lg">
                Waiting for your review
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Latest submissions requiring your attention
              </p>
            </div>
          </div>

          <Link
            href="/admin/practices"
            className="inline-flex items-center gap-2 rounded-xl border border-[#445FA0]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#445FA0] shadow-sm transition-all duration-200 hover:border-[#445FA0] hover:bg-[#445FA0] hover:text-white hover:shadow-md sm:text-sm"
          >
            View all
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* Pending Practice List */}
        <QueryState
          query={practices}
          isEmpty={!pending.length}
          emptyText="You're all caught up — there are no pending practices."
        >
          <div className="divide-y divide-[#E8EDF5]">
            {pending.map((p) => (
              <Link
                key={p._id}
                href="/admin/practices"
                className="group flex items-center gap-3 px-5 py-4 transition-all duration-200 hover:bg-[#F1F4FA]/70 sm:px-6"
              >
                {/* Document Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCE3F0] bg-[#F8FAFD] text-[#445FA0] transition-all duration-200 group-hover:border-[#445FA0]/30 group-hover:bg-[#445FA0]/10">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8" />
                  </svg>
                </div>

                {/* Practice Details */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#25365E] transition-colors group-hover:text-[#445FA0] sm:text-[15px]">
                    {p.bpName}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M5 21a7 7 0 0114 0" />
                      </svg>
                      {p.author?.name || "Unknown user"}
                    </span>

                    <span className="hidden text-slate-300 sm:inline">•</span>

                    <span className="inline-flex items-center gap-1">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {formatDateTime(p.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Status */}
                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge status={p.status} />

                  <svg
                    className="hidden h-4 w-4 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#445FA0] sm:block"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </QueryState>
      </section>
    </>
  );
}
