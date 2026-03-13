import { View, Text, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { getRandomWord } from "../services/wordService";
import useShake from "../hooks/useShake";

export default function GameScreen() {
  const [word, setWord] = useState("");

  const loadWord = async () => {
    const newWord = await getRandomWord();
    setWord(newWord);
  };

  useEffect(() => {
    loadWord();
  }, []);

  useShake(() => {
    loadWord();
  });

  return (
    <View style={styles.container}>
      <Text style={styles.word}>{word}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0ea5e9",
  },
  word: {
    fontSize: 130,
    fontWeight: "bold",
  },
});
