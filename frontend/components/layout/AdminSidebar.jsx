import Sidebar from "./Sidebar";
import { useGetAdminPracticesQuery } from "@/store/api/adminApi";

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
  const { data } = useGetAdminPracticesQuery(
    {
      page: 1,
      limit: 1,
      status: "pending",
      category: "all",
      search: "",
    },
    {
      pollingInterval: 15000,
      refetchOnFocus: true,
    },
  );

  const pendingCount = data?.stats?.pending ?? 0;

  const sidebarItems = ITEMS.map((item) => ({
    ...item,
    badge:
      item.href === "/admin/practices" && pendingCount > 0
        ? pendingCount
        : null,
  }));

  return <Sidebar title="Admin Panel" items={sidebarItems} {...props} />;
}
