"use client";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  PlusCircle,
  Users,
} from "lucide-react";
import PracticeCard from "@/components/practice/PracticeCard";
import Avatar from "@/components/common/Avatar";
import AdoptModal from "./AdoptModal";
import { useGetMeQuery } from "@/store/api/authApi";
import { formatDate } from "@/lib/utils";

export default function FeedCard({ practice }) {
  const [open, setOpen] = useState(false);
  const { data: me } = useGetMeQuery();
  const isMine = !!me && String(practice.author?._id) === String(me.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`relative ${isMine ? "rounded-2xl ring-2 ring-emerald-200/70" : ""}`}
    >
      {/* "My BP" badge */}
      {isMine && (
        <span className="absolute -top-3 left-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-emerald-500/25">
          <BadgeCheck className="h-3.5 w-3.5" />
          My BP
        </span>
      )}

      <PracticeCard
        practice={practice}
        authorName={isMine ? `${practice.author?.name} (You)` : undefined}
      >
        <footer className="mt-5 border-t border-slate-100 pt-5">
          {practice.adoptions?.length > 0 && (
            <div className="mb-5">
              <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                    <Users className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-xs font-semibold tracking-wide text-slate-600">
                    Implementations
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                  {practice.adoptions.length}{" "}
                  {practice.adoptions.length === 1 ? "plant" : "plants"}
                </span>
              </div>

              <ul className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/75">
                {practice.adoptions.map((a, i) => (
                  <li
                    key={i}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3.5 py-2.5 text-xs text-slate-600 transition-colors duration-150 hover:bg-emerald-50/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <Avatar name={a.user?.name} size="h-7 w-7 text-[11px]" />
                      <span className="font-semibold text-slate-800">
                        {a.user?.name}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-900/90 px-2 py-0.5 text-[11px] font-semibold text-white whitespace-nowrap shrink-0">
                      <Building2 className="h-3 w-3 text-emerald-400" />
                      <span>{a.plant}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span>{a.responsibility}</span>
                    </span>

                    <span className="ml-auto inline-flex items-center gap-1.5 font-medium text-slate-500 tabular-nums whitespace-nowrap">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>Target: {formatDate(a.targetDate)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            {practice.adopted ? (
              <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-2 text-sm font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>You are implementing this practice</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-600/20 bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all duration-200 ease-out  hover:-translate-y-0.5  hover:from-emerald-700 hover:to-teal-700  hover:shadow-md hover:shadow-emerald-600/25  active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500  focus-visible:ring-offset-2 "
              >
                <PlusCircle className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:rotate-90" />

                <span className="whitespace-nowrap">
                  Accept &amp; Implement
                </span>

                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </footer>

        {open && (
          <AdoptModal practice={practice} onClose={() => setOpen(false)} />
        )}
      </PracticeCard>
    </motion.div>
  );
}
