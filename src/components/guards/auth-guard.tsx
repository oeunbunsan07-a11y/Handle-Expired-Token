import { tokenStorage } from '@/storages';
import { isTokenExpired } from '@/utils';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { authService } from "../../apis/services/auth-service";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await tokenStorage.getToken();

        if (!token) {
          setAuthState('unauthenticated');
          return;
        }

        // const test = "isTokenExpireeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjE5NWU2YzAxLWQxYTktNDNiNC1iYjUxLWRkZDIxMTA3N2UyYyIsImVtYWlsIjoiaGVuZ0BnbWFpbC5jb20iLCJyb2xlIjoidXNlciIsIm5hbWUiOiJoZW5nIiwiaWF0IjoxNzc5NTQzMjk3LCJleHAiOjE3Nzk1NDQxOTd9.Y3ev8H1xaTy8ItPbD7n1WxiWWYJYae78ts4pP9EQ45Y"
        const isExpired = isTokenExpired(token);

        if (isExpired) {
          await authService.refreshToken();
          router.replace("/(tabs)");
          return;
        }

        setAuthState('authenticated');
      } catch (error) {
        console.error('Invalid token:', error);
        await tokenStorage.clear()
        setAuthState('unauthenticated');
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (authState === 'unauthenticated') {
      router.replace('/(auth)/log-in');
    }
  }, [authState]);

  if (authState === 'loading') return null; // or a spinner

  return <>{children}</>;
}