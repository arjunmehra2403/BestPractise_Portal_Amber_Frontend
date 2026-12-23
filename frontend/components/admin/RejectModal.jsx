"use client";

import { useState } from "react";
import Modal from "@/components/common/Modal";

export default function RejectModal({ practice, loading, onConfirm, onClose }) {
  const [reason, setReason] = useState("");

  return (
    <Modal title="Reject best practice" onClose={onClose}>
      <div className="space-y-4">
        <div className="rounded-xl border border-[#445fa0]/15 bg-[#EEF2FA] p-4">
          <p className="text-sm font-semibold text-[#25365e]">
            {practice.bpName}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            The rejection reason will be shown to the user.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-[#25365e]">
            Rejection Reason
          </label>

          <textarea
            className="w-full resize-none rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 text-sm text-[#25365e] outline-none transition duration-200 placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
            rows={4}
            maxLength={500}
            placeholder="Write the reason..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          <p className="text-right text-xs text-slate-400">
            {reason.length}/500 characters
          </p>
        </div>

        <button
          type="button"
          className="mt-1 w-full rounded-xl bg-gradient-to-r from-[#ff0007] to-[#d90006] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-rose-500/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!reason.trim() || loading}
          onClick={() => onConfirm(reason.trim())}
        >
          {loading ? "Rejecting…" : "Reject"}
        </button>
      </div>
    </Modal>
  );
}
