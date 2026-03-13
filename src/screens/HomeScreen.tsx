import { View, BackHandler, StyleSheet } from "react-native";
import TitleText from "../components/atoms/TitleText";
import GameButton from "../components/atoms/GameButton";

type Props = {
  navigation: any;
};

export default function HomeScreen({ navigation }: Props) {
  const exitApp = () => {
    BackHandler.exitApp();
  };

  return (
    <View style={styles.container}>
      <TitleText>Juego de Palabras</TitleText>

      <GameButton title="Jugar" onPress={() => navigation.navigate("Game")} />

      <GameButton title="Salir" onPress={exitApp} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
  },
});
