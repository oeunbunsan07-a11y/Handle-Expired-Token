import { tokenStorage } from '@/storages';
import { isTokenExpired } from '@/utils';
import { router } from 'expo-router';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    handleRedirect();
  }, []);

  const handleRedirect = async () => {
    const token = await tokenStorage.getToken();
    // If the still valid
    if (token && !isTokenExpired(token)) {
      router.replace("/(tabs)")
    };
  };
  return null;
}

export default Index