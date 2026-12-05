'use client';
import DashboardShell from '@/components/layout/DashboardShell';
import AdminSidebar from '@/components/layout/AdminSidebar';

export default function AdminLayout({ children }) {
  return <DashboardShell role="admin" Sidebar={AdminSidebar}>{children}</DashboardShell>;
}
