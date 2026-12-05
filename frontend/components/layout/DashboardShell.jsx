"use client";
import { useState } from "react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import Spinner from "@/components/common/Spinner";
import Topbar from "./Topbar";

// Admin aur User dono dashboards isi shell ko use karte hain (alag sidebar ke saath)
export default function DashboardShell({ role, Sidebar, children }) {
  const { me, isLoading, allowed } = useAuthGuard(role);
  const [open, setOpen] = useState(false);

  if (isLoading || !allowed)
    return (
      <div className="grid min-h-screen place-items-center">
        <Spinner />
      </div>
    );
  return (
    <div className="min-h-screen lg:pl-64">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <Topbar me={me} onMenu={() => setOpen(true)} />

      <main
        className={`min-w-0 p-4 py-8 ${
          role === "user" ? "w-full max-w-none" : "mx-auto max-w-5xl"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
