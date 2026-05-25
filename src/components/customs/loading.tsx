import { useLoading } from "@/contexts/use-loading-contex"
import {
  ActivityIndicator,
  Modal,
  View,
} from "react-native"
import AppText from "./app-text"

const Loading = () => {
  const { isLoading } = useLoading()

  return (
    <Modal
      visible={isLoading}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.7)",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color="#ffffff" />
        <AppText style={{ marginBlockStart : 16 , color : "white"}}>{"រង់ចាំបន្តិច..."}</AppText>
      </View>
    </Modal>
  )
}

export default Loading