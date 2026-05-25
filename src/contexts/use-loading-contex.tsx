import Loading from "@/components/customs/loading";
import { createContext, useContext, useState } from "react";

interface LoadingState {
  isLoading: boolean,
  setIsLoading: (value: boolean) => void,
};

const LoadingContext = createContext<LoadingState | undefined>(undefined);

export const LoadingProvider = ({ children }: any) => {
  const [isLoading, setIsLoading] = useState(false);

  return <LoadingContext.Provider value={{
    isLoading,
    setIsLoading
  }}>
    <Loading /> {/* Your Loading UI Component */}
    {children}
  </LoadingContext.Provider>
}

// 7. Custom hook
export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider');
  }
  return context;
};

