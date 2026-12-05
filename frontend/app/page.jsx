'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Spinner from '@/components/common/Spinner';
import { useGetMeQuery } from '@/store/api/authApi';
import { homeFor } from '@/hooks/useAuthGuard';

// Role ke hisaab se sahi dashboard par bhejta hai
export default function Home() {
  const router = useRouter();
  const { data: me, isError } = useGetMeQuery();
  useEffect(() => {
    if (isError) router.replace('/login');
    else if (me) router.replace(homeFor(me.role));
  }, [me, isError, router]);
  return <div className="grid min-h-screen place-items-center"><Spinner /></div>;
}
