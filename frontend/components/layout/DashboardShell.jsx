"use client";

import { useState } from "react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import Spinner from "@/components/common/Spinner";
import Topbar from "./Topbar";

export default function DashboardShell({ role, Sidebar, children }) {
  const { me, isLoading, allowed } = useAuthGuard(role);
  const [open, setOpen] = useState(false);

  if (isLoading || !allowed) {
    return (
      <div className="grid min-h-screen place-items-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-w-0 lg:ml-64">
        <Topbar me={me} onMenu={() => setOpen(true)} />

        <main className="w-full min-w-0 px-4 py-5 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
