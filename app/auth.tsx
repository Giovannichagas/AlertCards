import { router } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    Animated,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from "react-native";
import { CARD_RATIO, Colors } from "../constants/theme";

const CARD_BACK = require("../assets/images/florLotus.jpeg");

// exemplos (depois você pode colocar 200+ frases aqui)
const MESSAGES = [
  "Respire fundo. Você está indo bem.",
  "Hoje, escolha a gentileza com você mesmo.",
  "Um passo pequeno ainda é progresso.",
  "Você não precisa resolver tudo agora.",
  "Faça o melhor possível com o que você tem.",
  "Confie no processo.",
  "Seu esforço importa.",
  "Pausa também é produtividade.",
  "Você é capaz de recomeçar.",
  "A clareza vem com a ação.",
];

const REVEAL_MS = 12000; // 12s

export default function CardsScreen() {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const useNativeDriver = Platform.OS !== "web";

  // tamanho “de carta”
  const cardW = Math.min(320, width - 48);
  const cardStyle = useMemo(
    () => ({ width: cardW, aspectRatio: CARD_RATIO }),
    [cardW]
  );

  const flip = useRef(new Animated.Value(0)).current; // 0 = costas / 180 = frente
  const timeoutRef = useRef<any>(null);

  const [frontText, setFrontText] = useState<string>("");
  const [isRevealed, setIsRevealed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const backRotate = flip.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  const frontRotate = flip.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  function pickRandomMessage() {
    const idx = Math.floor(Math.random() * MESSAGES.length);
    return MESSAGES[idx];
  }

  function animateTo(toValue: number, onDone?: () => void) {
    setIsAnimating(true);
    Animated.timing(flip, {
      toValue,
      duration: 650,
      useNativeDriver,
    }).start(() => {
      setIsAnimating(false);
      onDone?.();
    });
  }

  function handleDrawCard() {
    if (isAnimating || isRevealed) return;

    const msg = pickRandomMessage();
    setFrontText(msg);

    // vira pra frente
    animateTo(180, () => {
      setIsRevealed(true);

      // fica 12s e desvira
      timeoutRef.current = setTimeout(() => {
        animateTo(0, () => {
          setIsRevealed(false);
          setFrontText(""); // opcional: limpa a frase quando voltar
        });
      }, REVEAL_MS);
    });
  }

  return (
    <View style={styles.page}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </Pressable>

        <Text style={styles.title}>Suas Cartas</Text>

        <View style={{ width: 36 }} />
      </View>

      {/* CARTA */}
      <View style={[styles.cardWrap, cardStyle]}>
        {/* COSTAS */}
        <Animated.View
          style={[
            styles.cardFace,
            {
              transform: [{ perspective: 1000 }, { rotateY: backRotate }],
            },
          ]}
        >
          <View style={styles.cardInner}>
            <Animated.Image source={CARD_BACK} style={styles.backImage} />
          </View>
        </Animated.View>

        {/* FRENTE */}
        <Animated.View
          style={[
            styles.cardFace,
            styles.cardFaceFront,
            {
              transform: [{ perspective: 1000 }, { rotateY: frontRotate }],
            },
          ]}
        >
          <View style={[styles.cardInner, styles.frontInner]}>
            <Text style={styles.frontTitle}>Mensagem</Text>
            <Text style={styles.frontText}>{frontText || "—"}</Text>

            <Text style={styles.timerHint}>
              {isRevealed ? "A carta vai virar em 12s..." : "Clique para sortear uma carta"}
            </Text>
          </View>
        </Animated.View>
      </View>

      {/* BOTÃO */}
      <Pressable
        style={[
          styles.btn,
          (isRevealed || isAnimating) && { opacity: 0.6 },
        ]}
        onPress={handleDrawCard}
        disabled={isRevealed || isAnimating}
      >
        <Text style={styles.btnText}>
          {isRevealed ? "Aguarde..." : "Sortear carta"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: Colors.light.bg,
    alignItems: "center",
    padding: 20,
    paddingTop: 24,
  },

  topBar: {
    width: "100%",
    maxWidth: 520,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  backText: { color: Colors.light.text, fontSize: 18, fontWeight: "900" },
  title: { color: Colors.light.text, fontWeight: "900", fontSize: 18 },

  cardWrap: {
    position: "relative",
    borderRadius: 18,
  },

  cardFace: {
    position: "absolute",
    inset: 0 as any,
    backfaceVisibility: "hidden",
  },
  cardFaceFront: {
    backfaceVisibility: "hidden",
  },

  cardInner: {
    flex: 1,
    borderRadius: 18,
    overflow: "hidden", // ✅ garante que a imagem respeita o formato da carta
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.card,
  },

  backImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover", // ✅ preenche do tamanho da carta
  },

  frontInner: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.card,
  },
  frontTitle: { color: Colors.light.muted, fontWeight: "800", marginBottom: 10 },
  frontText: {
    color: Colors.light.text,
    fontWeight: "900",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  timerHint: {
    marginTop: 14,
    color: Colors.light.muted,
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
  },

  btn: {
    marginTop: 22,
    backgroundColor: Colors.light.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
    minWidth: 220,
    alignItems: "center",
  },
  btnText: { color: Colors.light.primaryText, fontWeight: "900" },
});
