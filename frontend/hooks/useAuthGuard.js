'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGetMeQuery } from '@/store/api/authApi';

export const homeFor = role => (role === 'admin' ? '/admin' : '/user');

/**
 * Page ko role ke hisaab se protect karta hai.
 * Login nahi => /login, galat role => uske apne dashboard par.
 */
export function useAuthGuard(requiredRole) {
  const router = useRouter();
  const { data: me, isLoading, isError } = useGetMeQuery();

  useEffect(() => {
    if (isError) router.replace('/login');
    else if (me && requiredRole && me.role !== requiredRole) router.replace(homeFor(me.role));
  }, [me, isError, requiredRole, router]);

  const allowed = !!me && (!requiredRole || me.role === requiredRole);
  return { me, isLoading, allowed };
}
