"use client";
import { memo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  PlusCircle,
  Users,
} from "lucide-react";
import PracticeCard from "@/components/practice/PracticeCard";
import Avatar from "@/components/common/Avatar";
import AdoptModal from "./AdoptModal";
import { useGetMeQuery } from "@/store/api/authApi";
import { formatDate } from "@/lib/utils";

function FeedCard({ practice }) {
  const [open, setOpen] = useState(false);
  const [showAdoptions, setShowAdoptions] = useState(false);
  const { data: me } = useGetMeQuery();

  const isMine = !!me && String(practice.author?._id) === String(me.id);
  const adoptions = practice.adoptions || [];
  const adoptionCount = adoptions.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl transition-shadow duration-200 hover:shadow-md ${
        isMine ? "ring-2 ring-emerald-200/80" : ""
      }`}
    >
      {/* Compact "My BP" Ribbon */}
      {isMine && (
        <span className="absolute -top-2.5 left-4 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm shadow-emerald-500/25">
          <BadgeCheck className="h-3 w-3" />
          My BP
        </span>
      )}

      <PracticeCard
        practice={practice}
        authorName={isMine ? `${practice.author?.name} (You)` : undefined}
      >
        {/* Compact Facebook-style Footer Action Bar */}
        <footer className="mt-4 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Left: Social Proof / Implementations Drawer Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              {adoptionCount > 0 ? (
                <button
                  type="button"
                  onClick={() => setShowAdoptions((prev) => !prev)}
                  aria-expanded={showAdoptions}
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50/60"
                >
                  {/* Stacked Mini Avatars (max 3) */}
                  <span className="flex -space-x-1.5">
                    {adoptions.slice(0, 3).map((a, idx) => (
                      <span
                        key={idx}
                        className="rounded-full ring-2 ring-white"
                      >
                        <Avatar name={a.user?.name} size="h-5 w-5 text-[9px]" />
                      </span>
                    ))}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="font-semibold text-slate-800">
                      {adoptionCount}
                    </span>
                    <span className="text-slate-500">
                      {adoptionCount === 1 ? "plant" : "plants"} implementing
                    </span>
                  </span>

                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                      showAdoptions ? "rotate-180 text-emerald-600" : ""
                    }`}
                  />
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Users className="h-3.5 w-3.5" />
                  <span>Be the first plant to implement</span>
                </span>
              )}
            </div>

            {/* Right: Implement CTA or Adopted Status */}
            {!isMine &&
              (practice.adopted ? (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200/80 bg-emerald-50/90 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Implementing</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-700 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                  <PlusCircle className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-90" />
                  <span className="whitespace-nowrap">
                    Accept &amp; Implement
                  </span>
                  <ArrowRight className="h-3 w-3 shrink-0 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              ))}
          </div>

          {/* Expandable Implementations List (Capped height for high adoption counts) */}
          <AnimatePresence initial={false}>
            {showAdoptions && adoptionCount > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <ul className="mt-3 max-h-56 divide-y divide-slate-200/70 overflow-y-auto rounded-xl border border-slate-200/80 bg-slate-50/75">
                  {adoptions.map((a, i) => (
                    <li
                      key={i}
                      className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 text-xs text-slate-600 transition-colors hover:bg-emerald-50/40"
                    >
                      <div className="flex items-center gap-2">
                        <Avatar
                          name={a.user?.name}
                          size="h-6 w-6 text-[10px]"
                        />
                        <span className="font-semibold text-slate-800">
                          {a.user?.name}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-white whitespace-nowrap shrink-0">
                        <Building2 className="h-2.5 w-2.5 text-emerald-400" />
                        <span>{a.plant}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <ClipboardCheck className="h-3 w-3 shrink-0 text-teal-600" />
                        <span className="truncate max-w-[200px]">
                          {a.responsibility}
                        </span>
                      </span>

                      <span className="ml-auto inline-flex items-center gap-1 font-medium text-slate-500 tabular-nums whitespace-nowrap">
                        <Calendar className="h-3 w-3 shrink-0 text-slate-400" />
                        <span>{formatDate(a.targetDate)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </footer>

        {open && (
          <AdoptModal practice={practice} onClose={() => setOpen(false)} />
        )}
      </PracticeCard>
    </motion.article>
  );
}

export default memo(FeedCard);
