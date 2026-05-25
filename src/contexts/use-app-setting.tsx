import * as SecureStore from 'expo-secure-store'; // 2. Import Expo SecureStore
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from 'react';
import { Platform } from 'react-native'; // 1. Import Platform module

import { darkTheme, lightTheme } from '@/theme/index';

interface AppSettingsContextType {
  themeMode: string;
  fontScale: number;
  loading: boolean;
  theme: any; 
  toggleTheme: () => void;
  increaseFont: () => void;
  decreaseFont: () => void;
  resetFont: () => void;
}

export const AppSettingsContext = createContext<AppSettingsContextType | undefined>(undefined);

const STORAGE_KEY = 'app_settings'; // SecureStore keys cannot contain special characters like '@'

interface ProviderProps {
  children: ReactNode;
}

export const AppSettingsProvider = ({ children }: ProviderProps) => {
  const [themeMode, setThemeMode] = useState('light');
  const [fontScale, setFontScale] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveSettings();
    }
  }, [themeMode, fontScale]);

  // 3. Platform-specific Load Abstract Method
  const loadSettings = async () => {
    try {
      let rawData: string | null = null;

      if (Platform.OS === 'web') {
        rawData = localStorage.getItem(STORAGE_KEY);
      } else {
        rawData = await SecureStore.getItemAsync(STORAGE_KEY);
      }

      if (rawData) {
        const parsed = JSON.parse(rawData);
        setThemeMode(parsed.themeMode || 'light');
        setFontScale(parsed.fontScale || 1);
      }
    } catch (error) {
      console.log('Load settings error:', error);
    } finally {
      setLoading(false);
    }
  };

  // 4. Platform-specific Save Abstract Method
  const saveSettings = async () => {
    try {
      const data = JSON.stringify({ themeMode, fontScale });

      if (Platform.OS === 'web') {
        localStorage.setItem(STORAGE_KEY, data);
      } else {
        await SecureStore.setItemAsync(STORAGE_KEY, data);
      }
    } catch (error) {
      console.log('Save settings error:', error);
    }
  };

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const increaseFont = () => {
    setFontScale(prev => Math.min(prev + 0.1, 1.2));
  };

  const decreaseFont = () => {
    setFontScale(prev => Math.max(prev - 0.1, 0.8));
  };

  const resetFont = () => {
    setFontScale(1);
  };

  const theme = (themeMode === 'light') ? lightTheme : darkTheme;

  return (
    <AppSettingsContext.Provider
      value={{
        themeMode,
        fontScale,
        loading,
        theme,
        toggleTheme,
        increaseFont,
        decreaseFont,
        resetFont
      }}
    >
      {children}
    </AppSettingsContext.Provider>
  );
};

export const useAppSettings = () => {
  const context = useContext(AppSettingsContext);
  if (!context) {
    throw new Error('useAppSettings must be used within an AppSettingsProvider');
  }
  return context;
};
