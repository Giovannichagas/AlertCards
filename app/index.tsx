import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/theme";

export default function Home() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>AlertCard</Text>
      <Text style={styles.subtitle}>Sorteie uma carta e leia a mensagem.</Text>

      <Pressable style={styles.btn} onPress={() => router.push("/auth")}>
        <Text style={styles.btnText}>Entrar / Cadastrar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: Colors.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: { fontSize: 32, fontWeight: "900", color: Colors.light.text },
  subtitle: {
    marginTop: 10,
    marginBottom: 24,
    color: Colors.light.muted,
    textAlign: "center",
  },
  btn: {
    backgroundColor: Colors.light.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  btnText: { color: Colors.light.primaryText, fontWeight: "800", fontSize: 14 },
});
