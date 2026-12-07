import Sidebar from "./Sidebar";

const ITEMS = [
  { href: "/admin", label: "Overview", icon: "overview" },
  { href: "/admin/all-practices", label: "All Best Practices", icon: "allPractices",},
  { href: "/admin/practices", label: "Review Practices", icon: "review" },
  { href: "/admin/adoptions", label: "Adoptions", icon: "adoptions" },
  { href: "/admin/users", label: "User Management", icon: "users" },
  { href: "/admin/bp-history", label: "BP History", icon: "bpHistory" },
];

export default function AdminSidebar(props) {
  return <Sidebar title="Admin Panel" items={ITEMS} {...props} />;
}
