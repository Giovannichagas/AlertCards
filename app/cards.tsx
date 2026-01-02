import React, { useRef, useState } from "react";
import {
    Animated,
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";

const CARD_BACK = require("../assets/images/florLotus.jpeg");

// Coloque 200+ frases aqui (pode repetir, sem problema)
const PHRASES: string[] = [
  "Você não precisa carregar o que não é seu.",
  "Há força quando você ocupa seu lugar.",
  "Honre o que veio antes de você.",
  "O que é visto pode ser transformado.",
  "Pertencimento é cura.",
  "Confie no passo possível agora.",
  "Sua história merece respeito.",
  "Você pode escolher diferente hoje.",
  "Eu tenho tudo o que preciso dentro de mim.",
  "A mudança começa com um pequeno ato de coragem.",
  "Permita-se sentir sem julgamento.",
  "Você é oe melhor de mim",
  "Agora eu faço diferente",
  "Você continua a viver em mim",
  "Eu olho para a sua assência, o AMOR",
  "Isso não tem nada a ver com voê",
  "Eu estou em paz, quando todos da minha família tem um lugar no meu coração",
  "Gratidão mamãe por você ser como é",
  "Está tudo bem",
  "Eu sigo para a vida que me espera",
  "Eu me alegro e agradeço por tudo que sou",
  "Eu sinto muito"
  // ...adicione até 200+ (ou importe de um arquivo)
];

function randomPhrase() {
  return PHRASES[Math.floor(Math.random() * PHRASES.length)];
}

export default function CardsScreen() {
  const { width } = useWindowDimensions();

  // Tamanho “de carta” (ratio ~ 2.5 x 3.5 => 0.714)
  const cardWidth = Math.min(320, Math.max(240, width * 0.78));
  const cardHeight = Math.round(cardWidth / 0.714);

  const [phrase, setPhrase] = useState<string>("");
  const [isFront, setIsFront] = useState(false);

  const flip = useRef(new Animated.Value(0)).current; // 0 = costas, 180 = frente

  const frontRotate = flip.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  const backRotate = flip.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  const frontOpacity = flip.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [0, 0, 1, 1],
  });

  const backOpacity = flip.interpolate({
    inputRange: [0, 89, 90, 180],
    outputRange: [1, 1, 0, 0],
  });

  function animateTo(value: number) {
    return new Promise<void>((resolve) => {
      Animated.timing(flip, {
        toValue: value,
        duration: 520,
        useNativeDriver: true,
      }).start(() => resolve());
    });
  }

  async function handleDraw() {
    // Se estiver mostrando a frente, volta para costas primeiro (fica bonito)
    if (isFront) {
      await animateTo(0);
      setIsFront(false);
    }

    // Sorteia a frase (pode repetir)
    setPhrase(randomPhrase());

    // Vira para mostrar a frase
    await animateTo(180);
    setIsFront(true);
  }

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Cartas Sistêmicas</Text>
      <Text style={styles.sub}>Clique para sortear uma carta</Text>

      <View style={{ height: 18 }} />

      {/* Área da carta */}
      <View style={{ width: cardWidth, height: cardHeight }}>
        {/* COSTAS */}
        <Animated.View
          pointerEvents={isFront ? "none" : "auto"}
          style={[
            styles.card,
            {
              width: cardWidth,
              height: cardHeight,
              opacity: backOpacity,
              transform: [{ perspective: 1200 }, { rotateY: backRotate }],
            },
          ]}
        >
          <ImageBackground source={CARD_BACK} style={styles.bg} imageStyle={styles.bgImg}>
            <View style={styles.backOverlay}>
              <Text style={styles.backText}>AlerCheck</Text>
            </View>
          </ImageBackground>
        </Animated.View>

        {/* FRENTE */}
        <Animated.View
          pointerEvents={isFront ? "auto" : "none"}
          style={[
            styles.card,
            styles.cardFront,
            {
              width: cardWidth,
              height: cardHeight,
              opacity: frontOpacity,
              transform: [{ perspective: 1200 }, { rotateY: frontRotate }],
            },
          ]}
        >
          <View style={styles.frontInner}>
            <Text style={styles.frontTitle}>Sua mensagem</Text>
            <Text style={styles.frontPhrase}>
              {phrase ? phrase : "Clique em Sortear para revelar uma frase"}
            </Text>
          </View>
        </Animated.View>
      </View>

      <View style={{ height: 18 }} />

      <Pressable style={styles.btn} onPress={handleDraw}>
        <Text style={styles.btnText}>Sortear carta</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#0b0f12", alignItems: "center", justifyContent: "center", padding: 16 },
  title: { color: "#fff", fontSize: 22, fontWeight: "900" },
  sub: { color: "rgba(255,255,255,0.55)", marginTop: 6, textAlign: "center" },

  card: {
    position: "absolute",
    top: 0,
    left: 0,
    borderRadius: 18,
    overflow: "hidden",
    backfaceVisibility: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  bg: { flex: 1 },
  bgImg: { resizeMode: "cover" },

  backOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 14,
    backgroundColor: "rgba(0,0,0,0.10)",
  },
  backText: { color: "rgba(255,255,255,0.9)", fontWeight: "900" },

  cardFront: {
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  frontInner: { flex: 1, padding: 18, justifyContent: "center" },
  frontTitle: { color: "#4AB625", fontWeight: "900", textAlign: "center", marginBottom: 10 },
  frontPhrase: { color: "#fff", fontSize: 15, fontWeight: "800", textAlign: "center", lineHeight: 22 },

  btn: { backgroundColor: "#4AB625", paddingVertical: 14, paddingHorizontal: 22, borderRadius: 14, marginTop: 6 },
  btnText: { color: "#fff", fontWeight: "900", fontSize: 16 },
});
