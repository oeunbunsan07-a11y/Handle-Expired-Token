import { useAppSettings } from '@/contexts/use-app-setting';
import { Text, View } from 'react-native';

const Calendar = () => {
  const { theme } = useAppSettings();
  return (
    <View style={{ flex : 1, backgroundColor : theme.background }}>
      <Text>Calendar</Text>
    </View>
  )
}

export default Calendar