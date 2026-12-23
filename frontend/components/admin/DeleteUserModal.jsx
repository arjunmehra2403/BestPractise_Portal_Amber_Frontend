"use client";

import { useEffect } from "react";
import Avatar from "@/components/common/Avatar";

export default function DeleteUserModal({
  user,
  onClose,
  onConfirm,
  isDeleting = false,
}) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && !isDeleting) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose, isDeleting]);

  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#25365e]/65 p-4 backdrop-blur-md animate-in fade-in duration-200"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#445fa0]/15 bg-white shadow-2xl shadow-[#25365e]/20 animate-in zoom-in-95 slide-in-from-bottom-3 duration-300">
        {/* Top accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#25365e] via-[#445fa0] to-[#ff0007]" />

        <div className="p-7 sm:p-8">
          {/* Delete icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-50 to-red-100 shadow-inner ring-1 ring-rose-200">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-[#ff0007]"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7h16" />
              <path d="M10 11v6m4-6v6" />
              <path d="M5 7l1 13h12l1-13" />
              <path d="M9 7V4h6v3" />
            </svg>
          </div>

          {/* Heading */}
          <div className="mt-5 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff0007]">
              Permanent action
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#25365e]">
              Delete this user?
            </h2>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
              Are you sure you want to permanently delete this account? This
              action cannot be undone.
            </p>
          </div>

          {/* User information */}
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#445fa0]/15 bg-[#F7F9FC] p-4">
            <Avatar name={user.name} size="h-12 w-12" />

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-[#25365e]">
                {user.name}
              </p>

              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>

            <span className="rounded-full border border-[#445fa0]/15 bg-[#EEF2FA] px-3 py-1 text-xs font-semibold capitalize text-[#445fa0]">
              {user.role}
            </span>
          </div>

          {/* Warning */}
          <div className="mt-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 9v4m0 4h.01" />
              <path d="M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z" />
            </svg>

            <p className="text-xs leading-5 text-amber-800">
              <span className="font-bold">Important:</span> The user account
              will be deleted. Related practice records and history are retained
              according to the system deletion policy.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-7 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="rounded-xl border border-[#445fa0]/20 bg-white px-4 py-3 text-sm font-semibold text-[#25365e] transition duration-200 hover:border-[#445fa0]/40 hover:bg-[#EEF2FA] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={isDeleting}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff0007] to-[#d90006] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-rose-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDeleting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Deleting...
                </>
              ) : (
                "Yes, Delete User"
              )}
            </button>
          </div>

          <p className="mt-4 text-center text-[11px] text-slate-400">
            Please verify the account before proceeding.
          </p>
        </div>
      </div>
    </div>
  );
}
