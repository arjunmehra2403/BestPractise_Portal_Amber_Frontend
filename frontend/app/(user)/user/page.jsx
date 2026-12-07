"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Layers,
  Lightbulb,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import QueryState from "@/components/common/QueryState";
import Avatar from "@/components/common/Avatar";
import FeedCard from "@/components/user/FeedCard";
import { useGetFeedQuery } from "@/store/api/practiceApi";
import { useGetMeQuery } from "@/store/api/authApi";

const PAGE_SIZE = 10;

const FILTERS = [
  { id: "all", label: "All" },
  { id: "available", label: "Available" },
  { id: "adopted", label: "Implementing" },
  { id: "mine", label: "My BPs" },
];

export default function NewsFeedPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const { data: me } = useGetMeQuery();

  // Server-side pagination
  const query = useGetFeedQuery({
    page,
    limit: PAGE_SIZE,
  });

  // Use currentData to avoid flashing stale page content while loading next page
  const feed = query.currentData;
  const items = useMemo(
    () => (Array.isArray(feed) ? feed : feed?.items || []),
    [feed],
  );

  const pagination = feed?.pagination;
  const totalPages = pagination?.totalPages || 0;
  const totalItems = pagination?.totalItems ?? items.length;

  // Client-side quick filter & search for current page items
  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((p) => {
      const isMine = !!me && String(p.author?._id) === String(me.id);
      if (filter === "mine" && !isMine) return false;
      if (filter === "adopted" && !p.adopted) return false;
      if (filter === "available" && p.adopted) return false;

      if (!q) return true;
      const haystack = [
        p.title,
        p.category,
        p.problem,
        p.solution,
        p.description,
        p.plant,
        p.author?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [items, search, filter, me]);

  // Quick stats from current feed slice
  const pageStats = useMemo(() => {
    let implementing = 0;
    let totalAdoptions = 0;
    for (const p of items) {
      if (p.adopted) implementing += 1;
      totalAdoptions += p.adoptions?.length || 0;
    }
    return { implementing, totalAdoptions };
  }, [items]);

  // Maximum 5 visible page numbers
  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const endPage = Math.min(totalPages, startPage + 4);
  const pageNumbers = useMemo(
    () =>
      Array.from(
        { length: Math.max(0, endPage - startPage + 1) },
        (_, i) => startPage + i,
      ),
    [startPage, endPage],
  );

  const changePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hasLocalFilter = search.trim() !== "" || filter !== "all";

  return (
    <div className="w-full max-w-none px-3 py-2 sm:px-5 lg:px-6">
      {/* Facebook-style Two-Column Layout: Centered Feed + Sticky Right Rail */}
      <div className="grid w-full min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        {/* ================= MAIN FEED COLUMN ================= */}
        <div className="w-full min-w-0 space-y-4">
          {/* Compact Facebook-style Composer Card */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-emerald-200/70 bg-white p-4 shadow-sm"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400" />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar
                  name={me?.name || "Amber User"}
                  size="h-10 w-10 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base">
                      Best Practices Feed
                    </h1>
                  </div>
                  <p className="truncate text-xs text-slate-500">
                    Share an operational improvement or adopt one for your plant
                  </p>
                </div>
              </div>

              <Link
                href="/user/submit"
                className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-500/30 active:translate-y-0 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" />
                <span>Share Practice</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.section>

          {/* Sticky Search & Filter Bar */}
          <div className="sticky top-2 z-20 rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-sm backdrop-blur-md">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              {/* Search on current page */}
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter practices, plant, author..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-1.5 pl-8 pr-8 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-3 focus:ring-emerald-100"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0">
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-emerald-600 text-white shadow-2xs"
                          : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle top progress bar while fetching next page */}
            {query.isFetching && (
              <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-emerald-100">
                <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
              </div>
            )}
          </div>

          {/* Feed Stream */}
          <QueryState
            query={{ ...query, data: feed }}
            isEmpty={!!feed && totalItems === 0}
            emptyText="No approved best practices yet."
          >
            <div className="space-y-4">
              {/* Feed meta row */}
              <div className="flex items-center justify-between px-1 text-xs text-slate-500">
                <span className="font-medium">
                  {hasLocalFilter
                    ? `${visibleItems.length} matching on this page`
                    : "Approved practices"}
                </span>
                <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                  {totalItems} Total
                </span>
              </div>

              {/* Practice Cards */}
              {visibleItems.length > 0 ? (
                <div className="space-y-4">
                  {visibleItems.map((p) => {
                    const isOwnPractice =
                      String(p.author?._id) === String(me?.id);

                    return (
                      <FeedCard
                        key={p._id}
                        practice={p}
                        isOwnPractice={isOwnPractice}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center shadow-2xs">
                  <p className="text-sm font-semibold text-slate-800">
                    No matching practices on page {page}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try clearing your filter or checking another page below.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setFilter("all");
                    }}
                    className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* Compact Pagination Bar */}
              {totalPages > 1 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
                  <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                    <p className="text-xs text-slate-500">
                      Showing{" "}
                      <span className="font-semibold text-slate-800">
                        {(page - 1) * PAGE_SIZE + 1}–
                        {(page - 1) * PAGE_SIZE + items.length}
                      </span>{" "}
                      of{" "}
                      <span className="font-semibold text-slate-800">
                        {totalItems}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => changePage(1)}
                        disabled={page === 1 || query.isFetching}
                        aria-label="First page"
                        className="hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
                      >
                        <ChevronsLeft className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => changePage(page - 1)}
                        disabled={
                          page === 1 ||
                          query.isFetching ||
                          !pagination?.hasPrevPage
                        }
                        className="flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Prev</span>
                      </button>

                      {pageNumbers.map((number) => (
                        <button
                          key={number}
                          type="button"
                          onClick={() => changePage(number)}
                          disabled={query.isFetching}
                          aria-label={`Page ${number}`}
                          aria-current={page === number ? "page" : undefined}
                          className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            page === number
                              ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm shadow-emerald-500/20"
                              : "border border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                          }`}
                        >
                          {number}
                        </button>
                      ))}

                      <button
                        type="button"
                        onClick={() => changePage(page + 1)}
                        disabled={
                          page === totalPages ||
                          query.isFetching ||
                          !pagination?.hasNextPage
                        }
                        className="flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => changePage(totalPages)}
                        disabled={page === totalPages || query.isFetching}
                        aria-label="Last page"
                        className="hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
                      >
                        <ChevronsRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </QueryState>
        </div>

        {/* ================= STICKY RIGHT RAIL (Desktop) ================= */}
        <aside className="hidden self-start space-y-4 lg:sticky lg:top-[140px] lg:block">
          {/* Feed Snapshot Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
            <div className="bg-gradient-to-br from-emerald-600 via-teal-500 to-emerald-500 p-4 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-200" />
                <h2 className="text-sm font-bold tracking-tight">
                  Plant Knowledge Hub
                </h2>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-emerald-50">
                Approved improvements ready to replicate across Amber Group
                plants.
              </p>
            </div>

            <div className="divide-y divide-slate-100 p-4">
              <div className="flex items-center justify-between pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                  <Layers className="h-3.5 w-3.5 text-emerald-600" />
                  Approved BPs
                </span>
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {totalItems}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                  Implementing (this page)
                </span>
                <span className="text-sm font-bold text-emerald-700 tabular-nums">
                  {pageStats.implementing}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                  <Building2 className="h-3.5 w-3.5 text-slate-500" />
                  Plant Adoptions (page)
                </span>
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {pageStats.totalAdoptions}
                </span>
              </div>
            </div>
          </div>

          {/* Quick How-To Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              How Replication Works
            </p>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                  1
                </span>
                <span>Browse approved practices from other plants.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                  2
                </span>
                <span>
                  Click <strong>Accept &amp; Implement</strong> to assign owner
                  &amp; target date.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                  3
                </span>
                <span>Track progress across DDN4, DDN5 &amp; DDN6.</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
