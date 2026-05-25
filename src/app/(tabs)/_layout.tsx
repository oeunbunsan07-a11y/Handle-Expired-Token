import AppText from '@/components/customs/app-text';
import { useAppSettings } from '@/contexts/use-app-setting';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  const { fontScale, theme } = useAppSettings();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',

        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 1,
          right: 1,
          elevation: 0,

          backgroundColor: theme.background,
          borderRadius: 24,

          height: 70,
          paddingBottom: 10,
          paddingTop: 10,

          borderTopWidth: 0,

          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 10,
          },
          shadowOpacity: 0.08,
          shadowRadius: 20,
        },

        sceneStyle: {
          backgroundColor: "white"
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{

          tabBarLabel: ({ color }) => (
            <AppText
              style={{
                color,
                fontSize: 12 * fontScale,
                marginBottom: 4,
              }}
            >
              ទំព័រដើម
            </AppText>
          ),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="calendar"
        options={{
          tabBarLabel: ({ color }) => (
            <AppText
              style={{
                color,
                fontSize: 12 * fontScale,
                marginBottom: 4,
              }}
            >
              ប្រតិទិន
            </AppText>
          ),

          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons
              name={
                focused
                  ? 'calendar-month'
                  : 'calendar-month-outline'
              }
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: ({ color }) => (
            <AppText
              style={{
                color,
                fontSize: 12  * fontScale,
                marginBottom: 4,
              }}
            >
              ប្រូហ្វាល់
            </AppText>
          ),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={
                focused
                  ? 'person'
                  : 'person-outline'
              }
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarLabel: ({ color }) => (
            <AppText
              style={{
                color,
                fontSize: 12  * fontScale,
                marginBottom: 4,
              }}
            >
              ការកំណត់
            </AppText>
          ),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={
                focused
                  ? 'settings'
                  : 'settings-outline'
              }
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}