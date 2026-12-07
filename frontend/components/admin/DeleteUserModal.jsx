
'use client';

import { useEffect } from 'react';
import Avatar from '@/components/common/Avatar';

export default function DeleteUserModal({
  user,
  onClose,
  onConfirm,
  isDeleting = false,
}) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, isDeleting]);

  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md animate-in fade-in duration-200"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isDeleting
        ) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/70 bg-white shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-3 duration-300">

        {/* Top accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-rose-400 via-red-500 to-orange-400" />

        <div className="p-7 sm:p-8">

          {/* Delete icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-red-50 shadow-inner ring-1 ring-red-100">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-red-600"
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              Permanent action
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              Delete this user?
            </h2>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
              Are you sure you want to permanently delete this
              account? This action cannot be undone.
            </p>
          </div>

          {/* User information */}
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <Avatar name={user.name} size="h-12 w-12" />

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-slate-900">
                {user.name}
              </p>

              <p className="truncate text-xs text-slate-500">
                {user.email}
              </p>
            </div>

            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-slate-600 ring-1 ring-slate-200">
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
              <span className="font-bold">Important:</span>{' '}
              The user account will be deleted. Related practice
              records and history are retained according to the
              system deletion policy.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-7 grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={isDeleting}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition hover:-translate-y-0.5 hover:from-red-700 hover:to-rose-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDeleting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Deleting...
                </>
              ) : (
                'Yes, Delete User'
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
