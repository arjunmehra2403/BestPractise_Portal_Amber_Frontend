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
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm">
        {/* Top Summary & Header */}
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50/90 via-white to-emerald-50/40 px-5 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-bold tracking-tight text-slate-900">
                  All Users
                </h3>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                  {stats.total} Total
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Manage user accounts, role access, and credentials
              </p>
            </div>

            {/* Quick Stats Strip */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 font-medium text-slate-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {stats.active} Active
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 font-medium text-slate-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                {stats.disabled} Disabled
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 font-medium text-slate-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                {stats.admins} Admins
              </span>
            </div>
          </div>

          {/* Search & Filters Toolbar */}
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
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
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/80"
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
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/80"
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
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none transition hover:border-slate-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100/80"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="disabled">Disabled</option>
              </select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-200 hover:text-slate-800"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Table Container (Handles large datasets cleanly) */}
        <div className="max-h-[600px] overflow-x-auto overflow-y-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead className="sticky top-0 z-10 border-b border-slate-200 bg-slate-50/95 backdrop-blur">
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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

            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedUsers.map((user) => (
                <tr
                  key={user._id}
                  className="group transition-colors hover:bg-emerald-50/30"
                >
                  {/* User Identity */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="h-10 w-10 shrink-0" />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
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
                          ? "bg-indigo-50 capitalize text-indigo-700 ring-1 ring-indigo-200/70"
                          : "bg-emerald-50 capitalize text-emerald-700 ring-1 ring-emerald-200/70"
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
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => toggle(user)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          user.active
                            ? "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        }`}
                      >
                        <Icon d={POWER} className="h-3.5 w-3.5" />
                        {user.active ? "Disable" : "Enable"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setResetFor(user)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-100 bg-indigo-50/70 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 transition hover:border-indigo-200 hover:bg-indigo-100/80"
                      >
                        <Icon d={KEY} className="h-3.5 w-3.5" />
                        Reset password
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteFor(user)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-100"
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
                    <p className="text-sm font-semibold text-slate-700">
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
                        className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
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
        <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span>
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredUsers.length === 0 ? 0 : startIndex + 1}
              </span>
              –
              <span className="font-semibold text-slate-900">
                {Math.min(startIndex + pageSize, filteredUsers.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">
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
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 outline-none focus:border-emerald-500"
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
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Icon d={CHEV_LEFT} className="h-3.5 w-3.5" />
              Prev
            </button>

            <span className="px-2.5 font-medium text-slate-700">
              Page{" "}
              <span className="font-semibold text-slate-900">{safePage}</span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">{totalPages}</span>
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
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
