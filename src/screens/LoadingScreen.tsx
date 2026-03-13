import { View, Text, StyleSheet } from "react-native";
import { useEffect } from "react";

type Props = {
  navigation: any;
};

export default function LoadingScreen({ navigation }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Home");
    }, 2000);

    return () => clearTimeout(timer); // limpieza por si el componente se desmonta
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Cargando...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
  },
});
