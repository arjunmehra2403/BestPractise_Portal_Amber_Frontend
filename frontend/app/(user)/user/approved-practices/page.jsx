"use client";

import { memo, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  Plus,
  Search,
  SearchX,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import {
  useGetMyApprovedPracticesQuery,
  usePrefetch,
} from "@/store/api/practiceApi";
import { API_URL, CATEGORIES, CATEGORY_STYLE, PLANTS } from "@/lib/constants";
import { formatDate, getErrorMessage } from "@/lib/utils";

const PAGE_SIZE = 9;
const EMPTY_FILTERS = { q: "", category: "" };

/* ============================ Helpers ============================ */

// Value ko delay ke baad update karta hai (search box ke liye)
function useDebouncedValue(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const formatSize = (bytes) => {
  if (!bytes) return "";
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

/* ======================== Presentational parts ======================== */

const Stat = memo(function Stat({ icon: Icon, label, value, tone }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold tabular-nums text-slate-900">
          {value ?? "–"}
        </p>
        <p className="truncate text-xs font-medium text-slate-500">{label}</p>
      </div>
    </div>
  );
});

const PracticeCard = memo(function PracticeCard({ practice: p }) {
  const details = `/user/practices/${p._id}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-300" />

      <div className="flex flex-1 flex-col p-5 pt-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
              CATEGORY_STYLE[p.category] || "bg-slate-100 text-slate-600"
            }`}
          >
            {p.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <BadgeCheck className="h-3.5 w-3.5" />
            Approved
          </span>
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
          <Link
            href={details}
            className="transition hover:text-emerald-700 focus-visible:underline focus-visible:outline-none"
          >
            {p.bpName}
          </Link>
        </h3>

        <span className="mt-1.5 inline-flex w-fit max-w-full truncate rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          Plan: {p.planName}
        </span>

        {p.description && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
            {p.description}
          </p>
        )}

        <div className="mt-auto space-y-2.5 pt-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>
              Approved on{" "}
              <span className="font-medium text-slate-700">
                {p.reviewedAt ? formatDate(p.reviewedAt) : "—"}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <Users className="h-3.5 w-3.5 shrink-0 text-teal-600" />
              {p.adoptionCount}{" "}
              {p.adoptionCount === 1 ? "implementation" : "implementations"}
            </span>
            {p.plants?.map((plant) => (
              <span
                key={plant}
                className="rounded-md bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-white"
              >
                {plant}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3">
        <a
          href={`${API_URL}/practices/${p._id}/file`}
          target="_blank"
          rel="noopener noreferrer"
          title={p.file?.originalName}
          className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-emerald-700"
        >
          <FileText className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          <span className="truncate">
            {p.file?.originalName || "Document"}
            {p.file?.size ? ` · ${formatSize(p.file.size)}` : ""}
          </span>
        </a>

        <Link
          href={details}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          Details
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
});

function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 pt-6 shadow-sm">
      <div className="flex justify-between">
        <div className="h-5 w-28 rounded-full bg-slate-100" />
        <div className="h-5 w-16 rounded-full bg-slate-100" />
      </div>
      <div className="mt-4 h-5 w-4/5 rounded bg-slate-100" />
      <div className="mt-2 h-4 w-24 rounded bg-slate-100" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-11/12 rounded bg-slate-100" />
        <div className="h-3 w-2/3 rounded bg-slate-100" />
      </div>
      <div className="mt-6 h-3 w-1/2 rounded bg-slate-100" />
    </div>
  );
}

function EmptyState({ filtered, onClear }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
        {filtered ? (
          <SearchX className="h-7 w-7" />
        ) : (
          <Sparkles className="h-7 w-7" />
        )}
      </div>
      <h3 className="mt-4 text-base font-bold text-slate-900">
        {filtered ? "No matching practices" : "No approved practices yet"}
      </h3>
      <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
        {filtered
          ? "Try a different search or category."
          : "Once an admin approves your submitted practice, it will appear here."}
      </p>
      <div className="mt-5 flex justify-center">
        {filtered ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Clear filters
          </button>
        ) : (
          <Link
            href="/user/submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700"
          >
            <Plus className="h-4 w-4" />
            Submit a practice
          </Link>
        )}
      </div>
    </div>
  );
}

const PAGE_BTN =
  "flex h-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-40";

const Pagination = memo(function Pagination({
  page,
  totalPages,
  totalItems,
  itemsCount,
  disabled,
  onChange,
}) {
  const numbers = useMemo(() => {
    const start = Math.max(1, Math.min(page - 2, totalPages - 4));
    const end = Math.min(totalPages, start + 4);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [page, totalPages]);

  if (!totalPages || totalPages <= 1) return null;

  const from = (page - 1) * PAGE_SIZE + 1;
  const to = (page - 1) * PAGE_SIZE + itemsCount;

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="mb-4 flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
        <p>
          Showing{" "}
          <span className="font-semibold text-slate-800">
            {from} - {to}
          </span>{" "}
          of <span className="font-semibold text-slate-800">{totalItems}</span>{" "}
          practices
        </p>
        <p>
          Page <span className="font-semibold text-emerald-700">{page}</span> of{" "}
          {totalPages}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => onChange(1)}
          disabled={disabled || page === 1}
          aria-label="First page"
          className={`${PAGE_BTN} hidden w-9 sm:flex`}
        >
          <ChevronsLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={disabled || page === 1}
          className={`${PAGE_BTN} gap-1 px-3 text-sm font-medium`}
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {numbers.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            disabled={disabled}
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 ${
              n === page
                ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                : "border border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
            }`}
          >
            {n}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={disabled || page === totalPages}
          className={`${PAGE_BTN} gap-1 px-3 text-sm font-medium`}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onChange(totalPages)}
          disabled={disabled || page === totalPages}
          aria-label="Last page"
          className={`${PAGE_BTN} hidden w-9 sm:flex`}
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
});

/* ================================ Page ================================ */

export default function ApprovedPracticesPage() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const debouncedQ = useDebouncedValue(filters.q.trim());

  // Stable args -> RTK cache hits (aur prefetch ke saath match)
  const args = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      q: debouncedQ,
      category: filters.category,
    }),
    [page, debouncedQ, filters.category],
  );

  const query = useGetMyApprovedPracticesQuery(args, {
    refetchOnMountOrArgChange: 30, // 30s tak cache fresh maana jayega
  });
  const prefetchPage = usePrefetch("getMyApprovedPractices");

  // currentData: naya page load hone tak purane page ka data nahi dikhata
  const data = query.currentData;
  const items = data?.items ?? [];
  const pagination = data?.pagination;
  const stats = data?.stats;
  const totalPages = pagination?.totalPages || 1;
  const hasFilters = Boolean(debouncedQ || filters.category);

  // Agla page pehle se load kar lo -> Next dabate hi instantly dikhega
  useEffect(() => {
    if (pagination?.hasNextPage) {
      prefetchPage({ ...args, page: page + 1 }, { ifOlderThan: 60 });
    }
  }, [pagination?.hasNextPage, args, page, prefetchPage]);

  // Page range se bahar chala jaye (data kam ho gaya) to last page par laao
  useEffect(() => {
    if (data && items.length === 0 && page > 1) setPage(totalPages);
  }, [data, items.length, page, totalPages]);

  const updateFilters = useCallback((patch) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setPage(1);
  }, []);

  const changePage = useCallback(
    (next) => {
      if (next < 1 || next > totalPages || next === page) return;
      setPage(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [page, totalPages],
  );

  return (
    <div className="w-full min-w-0">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-emerald-500 to-teal-400" />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Approved Practices
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Your best practices that have been approved and published to the
              feed
            </p>
          </div>
        </div>

        <Link
          href="/user/submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-700 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          New practice
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat
          icon={BadgeCheck}
          label="Approved practices"
          value={stats?.total}
          tone="bg-emerald-50 text-emerald-600"
        />
        <Stat
          icon={Users}
          label="Total implementations"
          value={stats?.implementations}
          tone="bg-teal-50 text-teal-600"
        />
        <Stat
          icon={Building2}
          label="Plants reached"
          value={stats ? `${stats.plants.length}/${PLANTS.length}` : undefined}
          tone="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:p-4">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={filters.q}
            onChange={(e) => updateFilters({ q: e.target.value })}
            placeholder="Search by BP name or plan name"
            maxLength={100}
            aria-label="Search practices"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <select
          value={filters.category}
          onChange={(e) => updateFilters({ category: e.target.value })}
          aria-label="Filter by category"
          className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 sm:w-60"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {(filters.q || filters.category) && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
            Clear
          </button>
        )}
      </div>

      {/* Content */}
      {query.isError && !data ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="mb-4 text-sm font-medium text-rose-600">
            {getErrorMessage(query.error)}
          </p>
          <button
            type="button"
            onClick={query.refetch}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Try again
          </button>
        </div>
      ) : !data ? (
        <div
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          aria-busy="true"
          aria-label="Loading practices"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState filtered={hasFilters} onClear={clearFilters} />
      ) : (
        <>
          <div
            aria-live="polite"
            aria-busy={query.isFetching}
            className={`grid gap-5 transition-opacity sm:grid-cols-2 xl:grid-cols-3 ${
              query.isFetching ? "opacity-60" : "opacity-100"
            }`}
          >
            {items.map((p) => (
              <PracticeCard key={p._id} practice={p} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            totalItems={pagination?.totalItems}
            itemsCount={items.length}
            disabled={query.isFetching}
            onChange={changePage}
          />
        </>
      )}
    </div>
  );
}
