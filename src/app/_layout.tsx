import { AuthGuard } from "@/components/guards/auth-guard";
import { configureGlobalText } from "@/config/text-config";
import { AppSettingsProvider, useAppSettings } from "@/contexts/use-app-setting";
import { LoadingProvider } from "@/contexts/use-loading-contex"; // 1. Fixed spelling typo
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";


// Initialize global font settings
configureGlobalText();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    k1: require("@/assets/fonts/KantumruyPro-Regular.ttf"),
    k2: require("@/assets/fonts/Siemreap-Regular.ttf"),
  });

  // Guard clause to prevent rendering UI before fonts load
  if (!fontsLoaded) {
    return null; 
  }

  return (
    <AuthGuard>
      <AppSettingsProvider>
        <LoadingProvider>
          {/* 2. Nested UI inside a sub-component so context is available */}
          <MainAppContent />
        </LoadingProvider>
      </AppSettingsProvider>
    </AuthGuard>
  );
}

// Separate component to safely consume AppSettingsContext
function MainAppContent() {
  const { theme } = useAppSettings(); // 3. Safe to call here now

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme?.background || "white" }} edges={['top', 'bottom']}>
      <Stack screenOptions={{
        contentStyle: {
          backgroundColor: theme?.background,
          paddingInlineStart: 16,
          paddingInlineEnd: 16,
          paddingBlockStart: 16,
        },
        headerShown: false
      }} />
    </SafeAreaView>
  );
}
