"use client";

import { useMemo, useState } from "react";

import Badge from "@/components/common/Badge";
import Avatar from "@/components/common/Avatar";

import ResetPasswordModal from "./ResetPasswordModal";
import DeleteUserModal from "./DeleteUserModal";

import {
  useUpdateUserMutation,
  useDeleteUserMutation,
} from "@/store/api/adminApi";

import { run } from "@/lib/notify";

const PAGE_SIZES = [10, 25, 50];

const Icon = ({ d, className = "h-4 w-4" }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const SEARCH = "M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z";

const KEY =
  "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4";

const TRASH = "M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14";

const POWER = "M18.36 6.64a9 9 0 11-12.73 0M12 2v10";

const CHEV_LEFT = "M15 18l-6-6 6-6";
const CHEV_RIGHT = "M9 18l6-6-6-6";

export default function UserTable({ users = [] }) {
  const [resetFor, setResetFor] = useState(null);
  const [deleteFor, setDeleteFor] = useState(null);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [update, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  // Summary metrics
  const stats = useMemo(() => {
    let active = 0;
    let admins = 0;

    for (const u of users) {
      if (u.active) active += 1;
      if (u.role === "admin") admins += 1;
    }

    return {
      total: users.length,
      active,
      disabled: users.length - active,
      admins,
    };
  }, [users]);

  // Filtered users
  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();

    return users.filter((u) => {
      const matchesQuery =
        !q ||
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q);

      const matchesRole = roleFilter === "all" || u.role === roleFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" ? u.active : !u.active);

      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;

  const paginatedUsers = useMemo(
    () => filteredUsers.slice(startIndex, startIndex + pageSize),
    [filteredUsers, startIndex, pageSize],
  );

  const hasFilters =
    search.trim() !== "" || roleFilter !== "all" || statusFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("all");
    setStatusFilter("all");
    setPage(1);
  };

  // Enable / Disable user
  const toggle = (user) => {
    run(
      update({
        id: user._id,
        active: !user.active,
      }),
      user.active ? "User disabled" : "User enabled",
    );
  };

  // Delete user API
  const handleDelete = async () => {
    if (!deleteFor) return;

    try {
      await deleteUser(deleteFor._id).unwrap();
      setDeleteFor(null);
    } catch (error) {
      console.error("Delete user error:", error);
      run(Promise.reject(error), "Unable to delete user");
    }
  };

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-[#445fa0]/20 bg-white shadow-sm shadow-[#25365e]/5">
        {/* Top Summary & Header */}
        <div className="border-b border-[#445fa0]/15 bg-gradient-to-r from-[#EEF2FA] via-white to-[#FCEEEF] px-5 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-bold tracking-tight text-[#25365e]">
                  All Users
                </h3>

                <span className="rounded-full bg-[#445fa0]/10 px-2.5 py-0.5 text-xs font-semibold text-[#445fa0] ring-1 ring-[#445fa0]/15">
                  {stats.total} Total
                </span>
              </div>

              <p className="mt-0.5 text-xs text-slate-500">
                Manage user accounts, role access, and credentials
              </p>
            </div>

            {/* Quick Stats Strip */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-100 bg-white px-2.5 py-1.5 font-medium text-slate-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#ff0007]" />
                {stats.active} Active
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-100 bg-white px-2.5 py-1.5 font-medium text-slate-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#ff0007]" />
                {stats.disabled} Disabled
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#445fa0]/15 bg-white px-2.5 py-1.5 font-medium text-slate-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#445fa0]" />
                {stats.admins} Admins
              </span>
            </div>
          </div>

          {/* Search & Filters Toolbar */}
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#445fa0]">
                <Icon d={SEARCH} />
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by name or email..."
                className="w-full rounded-xl border border-slate-200/90 bg-[#F7F9FC] py-2 pl-9 pr-3 text-sm text-[#25365e] outline-none transition placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Role Filter */}
              <select
                aria-label="Filter by role"
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setPage(1);
                }}
                className="rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-3 py-2 text-xs font-medium text-[#25365e] outline-none transition hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>

              {/* Status Filter */}
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-3 py-2 text-xs font-medium text-[#25365e] outline-none transition hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="disabled">Disabled</option>
              </select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-xl border border-[#ff0007]/20 bg-[#ff0007]/5 px-3 py-2 text-xs font-semibold text-[#e00007] transition hover:border-[#ff0007]/40 hover:bg-[#ff0007]/10"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Table Container */}
        <div className="max-h-[600px] overflow-x-auto overflow-y-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead className="sticky top-0 z-10 border-b border-[#445fa0]/15 bg-[#F1F4FA]/95 backdrop-blur">
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-[#25365e]">
                <th scope="col" className="px-5 py-3.5">
                  User
                </th>

                <th scope="col" className="px-4 py-3.5">
                  Role
                </th>

                <th scope="col" className="px-4 py-3.5">
                  Status
                </th>

                <th scope="col" className="px-5 py-3.5 text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#445fa0]/10 text-sm">
              {paginatedUsers.map((user) => (
                <tr
                  key={user._id}
                  className="group transition-colors hover:bg-[#EEF2FA]/70"
                >
                  {/* User Identity */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="h-10 w-10 shrink-0" />

                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#25365e]">
                          {user.name}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Badge
                      className={
                        user.role === "admin"
                          ? "bg-[#445fa0]/10 capitalize text-[#25365e] ring-1 ring-[#445fa0]/20"
                          : "bg-slate-100 capitalize text-slate-600 ring-1 ring-slate-200"
                      }
                    >
                      {user.role}
                    </Badge>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <Badge
                      className={
                        user.active
                          ? "inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70"
                          : "inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 ring-1 ring-rose-200/70"
                      }
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          user.active ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                      />

                      {user.active ? "Active" : "Disabled"}
                    </Badge>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-3.5 whitespace-nowrap text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      {/* Enable / Disable */}
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => toggle(user)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          user.active
                            ? "border-slate-200 bg-white text-slate-600 hover:border-[#ff0007]/30 hover:bg-[#ff0007]/5 hover:text-[#e00007]"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        }`}
                      >
                        <Icon d={POWER} className="h-3.5 w-3.5" />

                        {user.active ? "Disable" : "Enable"}
                      </button>

                      {/* Reset Password */}
                      <button
                        type="button"
                        onClick={() => setResetFor(user)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#445fa0]/20 bg-[#EEF2FA] px-2.5 py-1.5 text-xs font-semibold text-[#445fa0] transition hover:border-[#445fa0]/40 hover:bg-[#445fa0]/15 hover:text-[#25365e]"
                      >
                        <Icon d={KEY} className="h-3.5 w-3.5" />
                        Reset password
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => setDeleteFor(user)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#ff0007]/20 bg-[#ff0007]/5 px-2.5 py-1.5 text-xs font-semibold text-[#e00007] transition hover:border-[#ff0007]/40 hover:bg-[#ff0007]/10"
                      >
                        <Icon d={TRASH} className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {/* Empty / No Match State */}
              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-14 text-center">
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#EEF2FA] text-[#445fa0]">
                      <Icon d={SEARCH} className="h-5 w-5" />
                    </div>

                    <p className="text-sm font-semibold text-[#25365e]">
                      {hasFilters
                        ? "No users match your search or filters"
                        : "No users found"}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {hasFilters
                        ? "Try adjusting your search query or clearing filters."
                        : "Create a user to get started."}
                    </p>

                    {hasFilters && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-3 rounded-lg border border-[#ff0007]/20 bg-[#ff0007]/5 px-3 py-1.5 text-xs font-semibold text-[#e00007] transition hover:border-[#ff0007]/40 hover:bg-[#ff0007]/10"
                      >
                        Reset filters
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col gap-3 border-t border-[#445fa0]/15 bg-[#F1F4FA]/80 px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span>
              Showing{" "}
              <span className="font-semibold text-[#25365e]">
                {filteredUsers.length === 0 ? 0 : startIndex + 1}
              </span>
              –
              <span className="font-semibold text-[#25365e]">
                {Math.min(startIndex + pageSize, filteredUsers.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-[#25365e]">
                {filteredUsers.length}
              </span>{" "}
              users
            </span>

            <select
              aria-label="Rows per page"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="rounded-lg border border-slate-200/90 bg-white px-2 py-1 text-xs font-medium text-[#25365e] outline-none transition focus:border-[#445fa0] focus:ring-2 focus:ring-[#445fa0]/10"
            >
              {PAGE_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size} / page
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-[#25365e] transition hover:border-[#445fa0]/25 hover:bg-[#EEF2FA] hover:text-[#445fa0] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Icon d={CHEV_LEFT} className="h-3.5 w-3.5" />
              Prev
            </button>

            <span className="px-2.5 font-medium text-slate-700">
              Page{" "}
              <span className="font-semibold text-[#25365e]">{safePage}</span>{" "}
              of{" "}
              <span className="font-semibold text-[#25365e]">{totalPages}</span>
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-[#25365e] transition hover:border-[#445fa0]/25 hover:bg-[#EEF2FA] hover:text-[#445fa0] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Next
              <Icon d={CHEV_RIGHT} className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Reset Password Modal */}
      {resetFor && (
        <ResetPasswordModal user={resetFor} onClose={() => setResetFor(null)} />
      )}

      {/* Delete User Modal */}
      {deleteFor && (
        <DeleteUserModal
          user={deleteFor}
          onClose={() => setDeleteFor(null)}
          onConfirm={handleDelete}
          isDeleting={isDeleting}
        />
      )}
    </>
  );
}
