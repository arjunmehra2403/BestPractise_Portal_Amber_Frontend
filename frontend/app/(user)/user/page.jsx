"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Lightbulb, Plus } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import FeedCard from "@/components/user/FeedCard";
import { useGetFeedQuery } from "@/store/api/practiceApi";

export default function NewsFeedPage() {
  const query = useGetFeedQuery();

  return (
    <div className="mx-auto max-w-3xl">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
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

      <PageHeader
        title="News Feed"
        subtitle="Approved best practices from across the plants. Accept one to implement it at your plant"
      />

      <QueryState
        query={query}
        isEmpty={!query.data?.length}
        emptyText="No approved best practices yet."
      >
        <div className="space-y-5">
          {query.data?.map((p) => (
            <FeedCard key={p._id} practice={p} />
          ))}
        </div>
      </QueryState>
    </div>
  );
}
