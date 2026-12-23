"use client";

import { PLANTS } from "@/lib/constants";

const PLANT_TABS = [
  { label: "All plants", value: "" },
  ...PLANTS.map((p) => ({ label: p, value: p })),
];

// filters = { plant, user }, adopters = [{ _id, name, total }]
export default function AdoptionFilters({ filters, adopters = [], onChange }) {
  const active = filters.plant || filters.user;

  return (
    <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#445fa0]/15 bg-white p-4 shadow-sm transition duration-200 hover:shadow-md hover:shadow-[#445fa0]/5">
      {/* Plant Tabs */}
      <div className="inline-flex flex-wrap rounded-xl border border-[#445fa0]/15 bg-[#F7F9FC] p-1">
        {PLANT_TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => onChange({ plant: t.value })}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 ${
              filters.plant === t.value
                ? "bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#526fb6] text-white shadow-md shadow-[#445fa0]/20"
                : "text-slate-600 hover:bg-white hover:text-[#445fa0]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* User Filter */}
      <select
        className="w-full max-w-xs rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-2.5 text-sm font-medium text-[#25365e] outline-none transition duration-200 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
        value={filters.user}
        onChange={(e) => onChange({ user: e.target.value })}
        aria-label="Filter by user"
      >
        <option value="">All users</option>
        {adopters.map((a) => (
          <option key={a._id} value={a._id}>
            {a.name} ({a.total})
          </option>
        ))}
      </select>

      {/* Clear Filters */}
      {active && (
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-[#445fa0]/20 bg-[#EEF2FA] px-4 py-2.5 text-sm font-semibold text-[#445fa0] transition duration-200 hover:border-[#445fa0]/40 hover:bg-[#445fa0] hover:text-white"
          onClick={() => onChange({ plant: "", user: "" })}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
            <path
              d="M18 6 6 18M6 6l12 12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Clear filters
        </button>
      )}
    </div>
  );
}
