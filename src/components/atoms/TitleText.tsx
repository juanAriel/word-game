import { Text, StyleSheet } from "react-native";

type Props = {
  children: React.ReactNode;
};

export default function TitleText({ children }: Props) {
  return <Text style={styles.title}>{children}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 32,
    textAlign: "center",
  },
});
