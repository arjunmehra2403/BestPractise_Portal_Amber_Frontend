"use client";

import { useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import Pagination from "@/components/common/Pagination";
import StatCard from "@/components/admin/StatCard";
import AdoptionFilters from "@/components/admin/AdoptionFilters";
import AdoptionTable from "@/components/admin/AdoptionTable";
import {
  useGetAdoptersQuery,
  useGetAdoptionsQuery,
} from "@/store/api/adminApi";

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

export default function AdoptionsPage() {
  const [filters, setFilters] = useState({
    plant: "",
    user: "",
    page: 1,
  });

  const adopters = useGetAdoptersQuery();
  const query = useGetAdoptionsQuery(filters);
  const items = query.data?.items ?? [];

  // filter badalne par page 1 par wapas
  const update = (patch) => setFilters((f) => ({ ...f, page: 1, ...patch }));

  return (
    <div className="mx-auto w-full space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Adoptions"
        subtitle="See which user implemented which best practice at which plant"
      />

      {/* Statistics */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Total adoptions (current filter)"
          value={query.data?.total}
          accent="bg-[#EAF0FC] text-[#445FA0]"
          icon={<Svg d="M3 21h18M5 21V9l5 3V9l5 3V4h4v17" />}
        />

        <StatCard
          label="Users who adopted"
          value={adopters.data?.length}
          accent="bg-[#EEF1F8] text-[#25365E]"
          icon={
            <Svg d="M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />
          }
        />
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-[#DCE3F0] bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-5">
        <AdoptionFilters
          filters={filters}
          adopters={adopters.data}
          onChange={update}
        />
      </div>

      {/* Adoption Table */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-[#DCE3F0] bg-white shadow-sm">
        <QueryState
          query={query}
          isEmpty={!items.length}
          emptyText="No adoptions found for these filters."
        >
          <AdoptionTable items={items} />

          <div className="border-t border-[#DCE3F0] bg-[#F8F9FC] px-4 py-3 sm:px-5">
            <Pagination
              page={query.data?.page ?? 1}
              pages={query.data?.pages}
              total={query.data?.total}
              onChange={(page) => setFilters((f) => ({ ...f, page }))}
            />
          </div>
        </QueryState>
      </div>
    </div>
  );
}
