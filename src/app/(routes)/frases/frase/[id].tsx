import { useFraseAleatoria } from "@/src/data/frases/useFraseAleatoria";
import { colors } from "@/src/theme/color";

import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import React, { useEffect } from "react";

import {
  ActivityIndicator,
  Clipboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";

import Animated, { FadeOut, SlideInDown } from "react-native-reanimated";

export default function TelaFrases() {
  const { id } = useLocalSearchParams<{ id?: string }>();

  const router = useRouter();

  const categoria = id ?? "Motivacional";

  const { frase, proxima, anterior, podeVoltar } = useFraseAleatoria(categoria);

  useEffect(() => {
    if (!frase) {
      proxima();
    }
  }, [frase]);

  async function copyToClipboard() {
    if (!frase?.text) return;

    Clipboard.setString(frase.text);

    ToastAndroid.show(
      "Copiado para a área de transferência",
      ToastAndroid.SHORT,
    );
  }

  if (!frase) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Carregando...</Text>

        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable hitSlop={10} onPress={() => router.back()}>
          <Feather name="chevron-left" size={32} color={colors.primary} />
        </Pressable>
        <Text
          numberOfLines={1}
          style={[styles.texto, { color: colors.primary, fontWeight: "500" }]}
        >
          {id}
        </Text>

        <Pressable hitSlop={10} onPress={copyToClipboard}>
          <Feather name="clipboard" size={28} color={colors.primary} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.Text
          key={frase.id}
          entering={SlideInDown.springify().damping(15)}
          exiting={FadeOut.duration(200)}
          style={styles.texto}
        >
          {frase.text}
        </Animated.Text>
      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity
          disabled={!podeVoltar}
          style={[styles.secondaryButton, !podeVoltar && styles.disabled]}
          onPress={anterior}
        >
          <Feather
            name="chevron-left"
            size={22}
            color={podeVoltar ? colors.primary : "#666"}
          />

          <Text
            style={[styles.secondaryText, !podeVoltar && styles.disabledText]}
          >
            Anterior
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.botao}
          onPress={proxima}
        >
          <Text style={styles.secondaryText}>Próxima</Text>

          <Feather name="chevron-right" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark.background,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginRight: 6,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  texto: {
    fontSize: 26,
    lineHeight: 34,
    textAlign: "center",
    fontWeight: "bold",
    color: "#fff",
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 6,
    paddingBottom: 6,
  },

  botao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 14,
    borderRadius: 30,
  },

  botaoTexto: {
    color: colors.dark.background,
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  secondaryText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 16,
  },

  disabled: {
    opacity: 0.4,
  },

  disabledText: {
    color: "#666",
  },

  loading: {
    flex: 1,
    backgroundColor: colors.dark.background,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  loadingText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "600",
  },
});
