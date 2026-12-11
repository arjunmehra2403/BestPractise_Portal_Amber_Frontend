"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import Spinner from "@/components/common/Spinner";
import Topbar from "./Topbar";

const STORAGE_KEY = "sidebar-collapsed";

export default function DashboardShell({ role, Sidebar, children }) {
  const { me, isLoading, allowed } = useAuthGuard(role);
  const [open, setOpen] = useState(false); // mobile drawer
  const [collapsed, setCollapsed] = useState(false); // desktop mini mode

  // Saved preference restore
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === "1");
    } catch {}
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {}
      return next;
    });
  }, []);

  // Shortcut: Ctrl/Cmd + B
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "b") return;
      const el = e.target;
      const typing =
        el?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(el?.tagName);
      if (typing) return;
      e.preventDefault();
      toggleCollapsed();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [toggleCollapsed]);

  if (isLoading || !allowed) {
    return (
      <div className="grid min-h-screen place-items-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        collapsed={collapsed}
        onToggle={toggleCollapsed}
      />

      <div
        className={`min-w-0 transition-[margin] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        <Topbar me={me} onMenu={() => setOpen(true)} />

        <main className="w-full min-w-0 px-4 py-5 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
