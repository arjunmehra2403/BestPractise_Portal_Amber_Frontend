"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Lightbulb,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import FeedCard from "@/components/user/FeedCard";
import { useGetFeedQuery } from "@/store/api/practiceApi";

const PAGE_SIZE = 10;

export default function NewsFeedPage() {
  const [page, setPage] = useState(1);

  // Server-side pagination
  const query = useGetFeedQuery({
    page,
    limit: PAGE_SIZE,
  });

  // Use currentData to avoid displaying the previous page
  // while the next page is loading.
  const feed = query.currentData;

  const items = Array.isArray(feed) ? feed : feed?.items || [];

  const pagination = feed?.pagination;

  const totalPages = pagination?.totalPages || 0;
  const totalItems = pagination?.totalItems ?? items.length;

  // Generate a maximum of 5 visible page numbers
  const startPage = Math.max(1, Math.min(page - 2, totalPages - 4));

  const endPage = Math.min(totalPages, startPage + 4);

  const pageNumbers = Array.from(
    { length: Math.max(0, endPage - startPage + 1) },
    (_, i) => startPage + i,
  );

  const changePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) {
      return;
    }

    setPage(newPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full max-w-none px-3 sm:px-5 lg:px-6">
      {/* Existing Banner - unchanged */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-500 to-emerald-400 p-6 text-white shadow-xl shadow-emerald-500/20 sm:p-8"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:20px_20px] opacity-60" />

        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-2xl" />

        <div className="pointer-events-none absolute -bottom-12 right-20 h-36 w-36 rounded-full bg-amber-200/30 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-sm sm:inline-flex">
              <Lightbulb className="h-6 w-6 text-amber-200" />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl text-balance">
                Have an improvement worth sharing?
              </h2>

              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-emerald-50">
                Document it once and let every plant benefit from it.
              </p>
            </div>
          </div>

          <Link
            href="/user/submit"
            className="group relative inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-600 sm:self-center whitespace-nowrap"
          >
            <Plus className="h-4 w-4 text-emerald-600 transition-transform duration-200 group-hover:rotate-90" />

            <span>Submit a practice</span>

            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </motion.section>

      {/* Feed Header */}
      <PageHeader
        title="News Feed"
        subtitle="Approved best practices from across the plants. Accept one to implement it at your plant"
      />

      {/* Feed and pagination */}
      <QueryState
        query={{
          ...query,
          data: feed,
        }}
        isEmpty={!!feed && totalItems === 0}
        emptyText="No approved best practices yet."
      >
        <div className="space-y-5">
          {/* Feed information */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600">
              Approved practices
            </p>

            <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              {totalItems} Total
            </span>
          </div>

          {/* Practice Cards */}
          <div className="space-y-5">
            {items.map((p) => (
              <FeedCard key={p._id} practice={p} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              {/* Pagination information */}
              <div className="mb-4 flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
                <p>
                  Showing{" "}
                  <span className="font-semibold text-slate-800">
                    {(page - 1) * PAGE_SIZE + 1}
                    {" - "}
                    {(page - 1) * PAGE_SIZE + items.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-800">
                    {totalItems}
                  </span>{" "}
                  practices
                </p>

                <p>
                  Page{" "}
                  <span className="font-semibold text-emerald-700">{page}</span>{" "}
                  of {totalPages}
                </p>
              </div>

              {/* Pagination Controls */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {/* First Page */}
                <button
                  type="button"
                  onClick={() => changePage(1)}
                  disabled={page === 1 || query.isFetching}
                  aria-label="First page"
                  className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </button>

                {/* Previous */}
                <button
                  type="button"
                  onClick={() => changePage(page - 1)}
                  disabled={
                    page === 1 || query.isFetching || !pagination?.hasPrevPage
                  }
                  className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                {/* Page Numbers */}
                {pageNumbers.map((number) => (
                  <button
                    key={number}
                    type="button"
                    onClick={() => changePage(number)}
                    disabled={query.isFetching}
                    aria-label={`Page ${number}`}
                    aria-current={page === number ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                      page === number
                        ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20"
                        : "border border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    {number}
                  </button>
                ))}

                {/* Next */}
                <button
                  type="button"
                  onClick={() => changePage(page + 1)}
                  disabled={
                    page === totalPages ||
                    query.isFetching ||
                    !pagination?.hasNextPage
                  }
                  className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* Last Page */}
                <button
                  type="button"
                  onClick={() => changePage(totalPages)}
                  disabled={page === totalPages || query.isFetching}
                  aria-label="Last page"
                  className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
                >
                  <ChevronsRight className="h-4 w-4" />
                </button>
              </div>

              {/* Loading indicator */}
              {query.isFetching && (
                <p
                  role="status"
                  className="mt-3 text-center text-xs font-medium text-emerald-600"
                >
                  Loading practices...
                </p>
              )}
            </div>
          )}
        </div>
      </QueryState>
    </div>
  );
}
