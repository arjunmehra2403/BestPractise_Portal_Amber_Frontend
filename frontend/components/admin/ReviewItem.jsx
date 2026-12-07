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
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={practice.status} />
        <span className="text-xs text-slate-500">{practice.author?.email}</span>
        {practice.status === "rejected" && (
          <span className="text-sm text-rose-600">
            Reason: {practice.rejectReason}
          </span>
        )}
      </div>

      <PracticeCard practice={practice}>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          {practice.status === "pending" && (
            <>
              <button
                type="button"
                className="btn inline-flex items-center gap-1.5"
                onClick={accept}
                disabled={isLoading}
              >
                <Check className="h-4 w-4" />
                Accept
              </button>
              <button
                type="button"
                className="btn-danger inline-flex items-center gap-1.5"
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
            className="btn-ghost ml-auto inline-flex items-center gap-1.5"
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
