import { useAppSettings } from '@/contexts/use-app-setting';
import { Text, View } from 'react-native';

const Index = () => {
  const { theme } = useAppSettings();
  return (
    <View style={{ backgroundColor : theme.background, flex : 1 }}>
      <Text>Index</Text>
    </View>
  )
}

export default Index