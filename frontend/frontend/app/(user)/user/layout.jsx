'use client';
import DashboardShell from '@/components/layout/DashboardShell';
import UserSidebar from '@/components/layout/UserSidebar';

export default function UserLayout({ children }) {
  return <DashboardShell role="user" Sidebar={UserSidebar}>{children}</DashboardShell>;
}
