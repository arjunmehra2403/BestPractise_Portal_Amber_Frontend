"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Eye,
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  RefreshCw,
  X,
  CalendarDays,
  User,
  Layers3,
  CheckCircle2,
  Clock3,
  XCircle,
  Users,
  Loader2,
  AlertCircle,
  Building2,
  ClipboardList,
} from "lucide-react";

import {
  useGetAdminPracticesQuery,
  useGetAdminPracticeDetailsQuery,
} from "@/store/api/adminApi";

// Change import path according to your project structure.

const CATEGORIES = [
  "Productivity Improvement",
  "Quality Improvement",
  "NVA Reduction",
  "Others",
];

const STATUS_TABS = [
  { label: "All Practices", value: "all", icon: Layers3 },
  { label: "Pending", value: "pending", icon: Clock3 },
  { label: "Accepted", value: "accepted", icon: CheckCircle2 },
  { label: "Rejected", value: "rejected", icon: XCircle },
];

const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  accepted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

const StatCard = ({ title, value, icon: Icon, color, bg }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          {value ?? 0}
        </p>
      </div>

      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${bg}`}
      >
        <Icon size={22} className={color} />
      </div>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const Icon =
    status === "accepted"
      ? CheckCircle2
      : status === "rejected"
        ? XCircle
        : Clock3;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${
        STATUS_STYLES[status] || STATUS_STYLES.pending
      }`}
    >
      <Icon size={13} />
      {status || "Pending"}
    </span>
  );
};

const SkeletonRows = () => (
  <>
    {Array.from({ length: 6 }).map((_, i) => (
      <tr key={i} className="animate-pulse border-b border-slate-100">
        {Array.from({ length: 7 }).map((_, j) => (
          <td key={j} className="px-5 py-5">
            <div className="h-4 w-full max-w-[130px] rounded bg-slate-100" />
          </td>
        ))}
      </tr>
    ))}
  </>
);

// ---------------- DETAILS MODAL ----------------

function PracticeDetailsModal({ id, onClose }) {
  const {
    data: practice,
    isLoading,
    isError,
    refetch,
  } = useGetAdminPracticeDetailsQuery(id, {
    skip: !id,
  });

  const p = practice?.data || practice;

  const fileUrl = process.env.NEXT_PUBLIC_API_URL
    ? `${process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/practices/${id}/file`
    : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-white px-6 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <ClipboardList size={15} />
              Practice Details
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Best Practice Information
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-white hover:text-slate-900"
            aria-label="Close details"
          >
            <X size={21} />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {isLoading ? (
            <div className="space-y-5">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-16 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : isError || !p ? (
            <div className="py-12 text-center">
              <AlertCircle className="mx-auto text-rose-500" size={35} />
              <p className="mt-3 font-semibold text-slate-800">
                Unable to load practice details
              </p>
              <button
                onClick={refetch}
                className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Best Practice Name
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">
                    {p.bpName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{p.planName}</p>
                </div>

                <StatusBadge status={p.status} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <User size={15} /> Submitted By
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {p.author?.name || "Deleted User"}
                  </p>
                  <p className="mt-1 break-all text-sm text-slate-500">
                    {p.author?.email || "Email unavailable"}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Layers3 size={15} /> Category
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {p.category}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <CalendarDays size={15} /> Submission Date
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {formatDate(p.createdAt)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <CalendarDays size={15} /> Review Date
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {formatDate(p.reviewedAt)}
                  </p>
                </div>
              </div>

              <section>
                <h4 className="mb-3 text-sm font-bold text-slate-800">
                  Description
                </h4>
                <div className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                  {p.description || "No description provided."}
                </div>
              </section>

              {p.rejectReason && (
                <section className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                  <h4 className="text-sm font-bold text-rose-700">
                    Rejection Reason
                  </h4>
                  <p className="mt-2 text-sm text-rose-700">{p.rejectReason}</p>
                </section>
              )}

              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800">
                    Adoption Details
                  </h4>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    {p.adoptions?.length || 0} Implementations
                  </span>
                </div>

                {p.adoptions?.length ? (
                  <div className="space-y-3">
                    {p.adoptions.map((adoption, index) => (
                      <div
                        key={adoption._id || index}
                        className="rounded-xl border border-slate-200 p-4"
                      >
                        <div className="flex flex-wrap justify-between gap-2">
                          <div>
                            <p className="font-semibold text-slate-800">
                              {adoption.user?.name || "Deleted User"}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {adoption.user?.email || "Email unavailable"}
                            </p>
                          </div>

                          <span className="h-fit rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            {adoption.plant}
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-slate-600">
                          <strong>Responsibility:</strong>{" "}
                          {adoption.responsibility}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          Target: {formatDate(adoption.targetDate)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                    No implementations yet.
                  </p>
                )}
              </section>

              <section>
                <h4 className="mb-3 text-sm font-bold text-slate-800">
                  Attached Document
                </h4>

                {p.file?.originalName ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                        <FileText size={23} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {p.file.originalName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {((p.file.size || 0) / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    {fileUrl && (
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                      >
                        <Download size={16} />
                        Download
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                    No attachment available.
                  </p>
                )}
              </section>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-white px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------- MAIN PAGE ----------------

export default function AllBestPractices() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [selectedId, setSelectedId] = useState(null);

  const queryArgs = useMemo(
    () => ({
      page,
      limit,
      status,
      category,
      search,
    }),
    [page, limit, status, category, search],
  );

  const { data, isLoading, isFetching, isError, refetch } =
    useGetAdminPracticesQuery(queryArgs, {
      refetchOnMountOrArgChange: true,
    });

  // Backend directly returns an array
  const items = Array.isArray(data) ? data : [];

  const stats = useMemo(() => {
    return {
      total: items.length,
      pending: items.filter((p) => p.status === "pending").length,
      accepted: items.filter((p) => p.status === "accepted").length,
      rejected: items.filter((p) => p.status === "rejected").length,
    };
  }, [items]);

  const pagination = {
    currentPage: 1,
    totalPages: 1,
    totalItems: items.length,
    hasNextPage: false,
    hasPrevPage: false,
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setStatus("all");
    setCategory("all");
    setPage(1);
  };

  const changeStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  const changeCategory = (value) => {
    setCategory(value);
    setPage(1);
  };

  const changeLimit = (value) => {
    setLimit(Number(value));
    setPage(1);
  };

  const startRecord = pagination.totalItems === 0 ? 0 : (page - 1) * limit + 1;

  const endRecord = Math.min(page * limit, pagination.totalItems);

  const pageNumbers = useMemo(() => {
    const total = pagination.totalPages;
    const start = Math.max(1, page - 2);
    const end = Math.min(total, page + 2);

    return Array.from(
      { length: Math.max(0, end - start + 1) },
      (_, i) => start + i,
    );
  }, [page, pagination.totalPages]);

  return (
    <div className="min-h-screen bg-[#f6f8fa] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* HEADER */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700">
              <Building2 size={15} />
              Administration / Best Practices
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              All Best Practices
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage, search and monitor all submitted best practices across
              plants.
            </p>
          </div>

          <button
            onClick={refetch}
            disabled={isFetching}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700 disabled:opacity-50 sm:self-center"
          >
            <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Practices"
            value={stats.total}
            icon={ClipboardList}
            color="text-slate-700"
            bg="bg-slate-100"
          />

          <StatCard
            title="Pending Review"
            value={stats.pending}
            icon={Clock3}
            color="text-amber-600"
            bg="bg-amber-50"
          />

          <StatCard
            title="Accepted Practices"
            value={stats.accepted}
            icon={CheckCircle2}
            color="text-emerald-600"
            bg="bg-emerald-50"
          />

          <StatCard
            title="Rejected Practices"
            value={stats.rejected}
            icon={XCircle}
            color="text-rose-600"
            bg="bg-rose-50"
          />
        </div>

        {/* MAIN TABLE CONTAINER */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* FILTER HEADER */}

          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Practice Directory
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Search and manage all submitted records
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Users size={15} />
                {pagination.totalItems} Total Records
              </div>
            </div>

            {/* STATUS TABS */}

            <div className="flex gap-2 overflow-x-auto pb-2">
              {STATUS_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = status === tab.value;

                const count =
                  tab.value === "all" ? stats.total : stats[tab.value];

                return (
                  <button
                    key={tab.value}
                    onClick={() => changeStatus(tab.value)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-emerald-600 text-white shadow-sm shadow-emerald-200"
                        : "bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-xs ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-white text-slate-500"
                      }`}
                    >
                      {count ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* SEARCH AND FILTERS */}

            <form
              onSubmit={handleSearch}
              className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[1fr_230px_auto_auto]"
            >
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search BP, plan, submitter name or email..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  value={category}
                  onChange={(e) => changeCategory(e.target.value)}
                  className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                >
                  <option value="all">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
              >
                <Search size={16} />
                Search
              </button>

              <button
                type="button"
                onClick={clearFilters}
                className="h-11 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Reset
              </button>
            </form>

            {search && (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                Showing results for
                <span className="rounded-md bg-emerald-50 px-2 py-1 font-semibold text-emerald-700">
                  {search}
                </span>
                <button
                  onClick={() => {
                    setSearch("");
                    setSearchInput("");
                    setPage(1);
                  }}
                  className="font-semibold text-rose-600 hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          {/* TABLE */}

          <div className="relative overflow-x-auto">
            {isFetching && !isLoading && (
              <div className="absolute right-4 top-3 z-10 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-emerald-700 shadow-md">
                <Loader2 size={14} className="animate-spin" />
                Updating...
              </div>
            )}

            <table className="w-full min-w-[1050px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Best Practice
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Submitted By
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Category
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Plant Adoption
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Submitted On
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <SkeletonRows />
                ) : isError ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-20 text-center">
                      <AlertCircle
                        size={35}
                        className="mx-auto text-rose-500"
                      />
                      <p className="mt-3 font-semibold text-slate-800">
                        Unable to load Best Practices
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Please check your connection and try again.
                      </p>
                      <button
                        onClick={refetch}
                        className="mt-4 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                      >
                        Retry
                      </button>
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-20 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                        <FileText size={30} />
                      </div>
                      <h3 className="mt-4 font-bold text-slate-800">
                        No Best Practices Found
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filters.
                      </p>
                      <button
                        onClick={clearFilters}
                        className="mt-4 text-sm font-semibold text-emerald-700 hover:underline"
                      >
                        Clear all filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr
                      key={item._id}
                      className="group transition-colors hover:bg-emerald-50/30"
                    >
                      {/* BP NAME */}

                      <td className="max-w-[280px] px-5 py-5">
                        <p className="truncate text-sm font-bold text-slate-800">
                          {item.bpName}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500">
                          {item.planName}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          ID: {item._id.slice(-8).toUpperCase()}
                        </p>
                      </td>

                      {/* AUTHOR */}

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                            {getInitials(item.author?.name)}
                          </div>
                          <div className="min-w-0">
                            <p className="max-w-[150px] truncate text-sm font-semibold text-slate-800">
                              {item.author?.name || "Deleted User"}
                            </p>
                            <p className="max-w-[170px] truncate text-xs text-slate-500">
                              {item.author?.email || "Unavailable"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* CATEGORY */}

                      <td className="px-5 py-5">
                        <span className="inline-block max-w-[165px] rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium leading-5 text-slate-600">
                          {item.category}
                        </span>
                      </td>

                      {/* ADOPTION */}

                      <td className="px-5 py-5">
                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {item.adoptions?.length || 0} Plants
                          </p>
                          <p className="mt-1 max-w-[150px] truncate text-xs text-slate-500">
                            {item.adoptions?.length
                              ? [
                                  ...new Set(
                                    item.adoptions.map((a) => a.plant),
                                  ),
                                ].join(", ")
                              : "Not adopted"}
                          </p>
                        </div>
                      </td>

                      {/* DATE */}

                      <td className="px-5 py-5">
                        <p className="text-sm font-medium text-slate-700">
                          {formatDate(item.createdAt)}
                        </p>
                      </td>

                      {/* STATUS */}

                      <td className="px-5 py-5">
                        <StatusBadge status={item.status} />
                      </td>

                      {/* ACTION */}

                      <td className="px-5 py-5 text-right">
                        <button
                          onClick={() => setSelectedId(item._id)}
                          className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-xs font-bold text-emerald-700 shadow-sm transition hover:border-emerald-600 hover:bg-emerald-600 hover:text-white"
                        >
                          <Eye size={15} />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}

          <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-white px-5 py-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>
                Showing{" "}
                <strong className="text-slate-800">
                  {startRecord}–{endRecord}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {pagination.totalItems}
                </strong>{" "}
                records
              </span>

              <select
                value={limit}
                onChange={(e) => changeLimit(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500"
                aria-label="Records per page"
              >
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                disabled={page <= 1 || isFetching}
                onClick={() => setPage(1)}
                aria-label="First page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronsLeft size={17} />
              </button>

              <button
                disabled={!pagination.hasPrevPage || isFetching}
                onClick={() => setPage((p) => p - 1)}
                aria-label="Previous page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              {pageNumbers.map((number) => (
                <button
                  key={number}
                  disabled={isFetching}
                  onClick={() => setPage(number)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                    page === number
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "border border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {number}
                </button>
              ))}

              <button
                disabled={!pagination.hasNextPage || isFetching}
                onClick={() => setPage((p) => p + 1)}
                aria-label="Next page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>

              <button
                disabled={page >= pagination.totalPages || isFetching}
                onClick={() => setPage(pagination.totalPages)}
                aria-label="Last page"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronsRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* DETAILS MODAL */}

        {selectedId && (
          <PracticeDetailsModal
            id={selectedId}
            onClose={() => setSelectedId(null)}
          />
        )}
      </div>
    </div>
  );
}
