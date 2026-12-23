"use client";

import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import CreateUserForm from "@/components/admin/CreateUserForm";
import UserTable from "@/components/admin/UserTable";
import { useGetUsersQuery } from "@/store/api/adminApi";

export default function UserManagementPage() {
  const query = useGetUsersQuery();

  return (
    <div className="mx-auto w-full space-y-6">
      {/* Page Header */}
      <PageHeader
        title="User Management"
        subtitle="Create users, enable or disable accounts and reset passwords"
      />

      {/* Main Content */}
      <div className="grid items-start gap-6 xl:grid-cols-[360px_1fr]">
        {/* Create User Section */}
        <div className="xl:sticky xl:top-6">
          <div className="overflow-hidden rounded-2xl border border-[#DCE3F0] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
            <div className="p-4 sm:p-5">
              <CreateUserForm />
            </div>
          </div>
        </div>

        {/* Users Table Section */}
        <div className="min-w-0 overflow-hidden rounded-2xl border border-[#DCE3F0] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
          <div className="flex flex-col gap-3 border-b border-[#DCE3F0] bg-gradient-to-r from-[#F1F4FA] to-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#445FA0]/10 text-[#445FA0]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="10" cy="7" r="4" />
                  <path d="M20 8v8m-4-4h8" />
                </svg>
              </div>

              <div>
                <h2 className="text-sm font-bold text-[#25365E]">All Users</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Manage portal users and their account access
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#DCE3F0] bg-white px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#445FA0]" />
              <span className="text-xs font-semibold text-[#445FA0]">
                {query.data?.length ?? 0} Users
              </span>
            </div>
          </div>

          <div className="min-w-0 p-4 sm:p-5">
            <QueryState
              query={query}
              isEmpty={!query.data?.length}
              emptyText="No users yet."
            >
              <UserTable users={query.data ?? []} />
            </QueryState>
          </div>
        </div>
      </div>
    </div>
  );
}
