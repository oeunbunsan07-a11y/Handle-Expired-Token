// app/(tabs)/settings.tsx (or any child component)
import { AppSettingsContext } from '@/contexts/use-app-setting';
import { useContext } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  // Hook directly into your context values and controls
  const settings = useContext(AppSettingsContext);

  // Safeguard in case you accidentally render this screen outside a Provider
  if (!settings) {
    return <Text>Error: Settings context not found.</Text>;
  }

  // Destructure what we need from our unified context state object
  const { 
    theme, 
    themeMode, 
    fontScale, 
    toggleTheme, 
    increaseFont, 
    decreaseFont, 
    resetFont 
  } = settings;

  return (
    // We use the dynamic 'theme' object from context to drive the background styles
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View>
        <Text style={[styles.title, { color: theme.text }]}>
          App Settings
        </Text>

        {/* 1. Theme Mode Switcher Row */}
        <View style={styles.settingCard}>
          <Text style={styles.label}>Current Mode: {themeMode.toUpperCase()}</Text>
          <TouchableOpacity style={styles.button} onPress={toggleTheme}>
            <Text style={styles.buttonText}>Toggle Theme</Text>
          </TouchableOpacity>
        </View>

        {/* 2. Font Scaler Control Row */}
        <View style={styles.settingCard}>
          {/* We multiply our base font size by the global context fontScale variable */}
          <Text style={[styles.label, { fontSize: 16 * fontScale }]}>
            Dynamic Font Size ({Math.round(fontScale * 100)}%)
          </Text>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.inlineButton} onPress={decreaseFont}>
              <Text style={styles.buttonText}>A-</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.inlineButton} onPress={increaseFont}>
              <Text style={styles.buttonText}>A+</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.inlineButton, styles.resetBtn]} onPress={resetFont}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  settingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    // Minimal shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#6366F1',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  inlineButton: {
    flex: 1,
    backgroundColor: '#6366F1',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  resetBtn: {
    backgroundColor: '#F1F5F9',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  resetText: {
    color: '#334155',
    fontWeight: '600',
  },
});