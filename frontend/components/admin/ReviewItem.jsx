"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import PracticeCard from "@/components/practice/PracticeCard";
import StatusBadge from "@/components/practice/StatusBadge";
import RejectModal from "./RejectModal";
import { useReviewPracticeMutation } from "@/store/api/adminApi";
import { run } from "@/lib/notify";

export default function ReviewItem({ practice }) {
  const [rejecting, setRejecting] = useState(false);
  const [review, { isLoading }] = useReviewPracticeMutation();

  const accept = () =>
    run(review({ id: practice._id, action: "accept" }), "Practice accepted");

  const reject = async (reason) => {
    const ok = await run(
      review({ id: practice._id, action: "reject", reason }),
      "Practice rejected",
    );
    if (ok) setRejecting(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={practice.status} />

        <span className="text-xs font-medium text-slate-500">
          {practice.author?.email}
        </span>

        {practice.status === "rejected" && (
          <span className="rounded-lg border border-rose-100 bg-rose-50 px-3 py-1 text-sm font-medium text-rose-600">
            Reason: {practice.rejectReason}
          </span>
        )}
      </div>

      <PracticeCard practice={practice}>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#445fa0]/15 pt-4">
          {practice.status === "pending" && (
            <>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#445fa0] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#445fa0]/20 transition duration-200 hover:-translate-y-0.5 hover:bg-[#354d88] hover:shadow-md hover:shadow-[#445fa0]/20 disabled:cursor-not-allowed disabled:opacity-50"
                onClick={accept}
                disabled={isLoading}
              >
                <Check className="h-4 w-4" />
                Accept
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-600 transition duration-200 hover:-translate-y-0.5 hover:border-rose-300 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => setRejecting(true)}
                disabled={isLoading}
              >
                <X className="h-4 w-4" />
                Reject
              </button>
            </>
          )}

          <Link
            href={`/admin/practices/${practice._id}`}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-[#445fa0]/15 bg-[#EEF2FA] px-4 py-2.5 text-sm font-semibold text-[#445fa0] transition duration-200 hover:-translate-y-0.5 hover:border-[#445fa0]/30 hover:bg-[#445fa0] hover:text-white"
          >
            View details
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </PracticeCard>

      {rejecting && (
        <RejectModal
          practice={practice}
          loading={isLoading}
          onConfirm={reject}
          onClose={() => setRejecting(false)}
        />
      )}
    </div>
  );
}
