import { createNativeStackNavigator } from "@react-navigation/native-stack"
import LoadingScreen from "../screens/LoadingScreen"
import { RootStackParamList } from "../types/navigation"
import HomeScreen from "../screens/HomeScreen"
import GameScreen from "../screens/GameScreen"

const Stack = createNativeStackNavigator<RootStackParamList>()

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loading" component={LoadingScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Game" component={GameScreen} />
    </Stack.Navigator>
  )
}