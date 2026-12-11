import Sidebar from "./Sidebar";
import { useGetPendingCountQuery } from "@/store/api/adminApi";

const ITEMS = [
  { href: "/admin", label: "Overview", icon: "overview" },
  {
    href: "/admin/all-practices",
    label: "All Best Practices",
    icon: "allPractices",
  },
  { href: "/admin/practices", label: "Review Practices", icon: "review" },
  { href: "/admin/adoptions", label: "Adoptions", icon: "adoptions" },
  { href: "/admin/users", label: "User Management", icon: "users" },
  { href: "/admin/bp-history", label: "BP History", icon: "bpHistory" },
];

export default function AdminSidebar(props) {
  const { data } = useGetPendingCountQuery(undefined, {
    pollingInterval: 15000,
    refetchOnFocus: true,
  });

  const pendingCount = data?.pending ?? 0;

  const sidebarItems = ITEMS.map((item) => ({
    ...item,
    badge:
      item.href === "/admin/practices" && pendingCount > 0
        ? pendingCount
        : null,
  }));

  return <Sidebar title="Admin Panel" items={sidebarItems} {...props} />;
}
