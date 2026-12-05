'use client';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import Avatar from '@/components/common/Avatar';
import { useLogoutMutation } from '@/store/api/authApi';
import { baseApi } from '@/store/api/baseApi';
import { run } from '@/lib/notify';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

export default function Topbar({ me, onMenu }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [logout, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    await run(logout(), 'Logged out');
    dispatch(baseApi.util.resetApiState());
    router.replace('/login');
  };

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur-xl">
      <button className="btn-ghost lg:hidden" onClick={onMenu} aria-label="Open menu">☰</button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">{greeting()}, {me.name.split(' ')[0]} 👋</p>
        <p className="hidden text-xs text-slate-500 sm:block">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
      <span className="hidden rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold capitalize text-emerald-700 sm:inline-block">{me.role}</span>
      <Avatar name={me.name} size="h-10 w-10" />
      <button className="btn-ghost" onClick={handleLogout} disabled={isLoading}>Logout</button>
    </header>
  );
}
