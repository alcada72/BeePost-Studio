import assetsPath from "@/src/constants/assets-path";
import { colors } from "@/src/theme/color";

import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

function Card({
  icon,
  title,
  children,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Feather name={icon} size={24} color={colors.primary} />
      </View>

      <Text style={styles.sectionTitle}>{title}</Text>

      {children}
    </View>
  );
}

export default function Page() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable hitSlop={10} onPress={() => router.back()}>
          <Feather name="chevron-left" size={32} color="#fff" />
        </Pressable>

        <Text style={styles.title}>Sobre</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Empresa */}
        <View style={styles.companyCard}>
          <Image source={assetsPath.logo} style={styles.logo} />

          <View style={{ flex: 1 }}>
            <Text style={styles.companyName}>BeePost Studio</Text>

            <Text style={styles.subtitle}>
              Criador de conteúdos para a internet
            </Text>
          </View>
        </View>

        <Card icon="info" title="Sobre o aplicativo">
          <Text style={styles.text}>
            Um aplicativo criado para inspirar pessoas diariamente através de
            frases, pensamentos e mensagens positivas.
          </Text>
        </Card>

        <Card icon="smartphone" title="Informações">
          <Text style={styles.item}>Versão: 1.0.0</Text>

          <Text style={styles.item}>Desenvolvido por Alçada Kilundica</Text>
        </Card>

        <Card icon="link" title="Links">
          <View style={styles.link}>
            <Feather name="github" size={20} color={colors.primary} />

            <Text style={styles.item}>GitHub</Text>
          </View>

          <View style={styles.link}>
            <Feather name="instagram" size={20} color={colors.primary} />

            <Text style={styles.item}>Instagram</Text>
          </View>
        </Card>

        <Card icon="heart" title="Créditos">
          <Text style={styles.text}>
            Feito com ❤️ e dedicação pela BeePost Studio.
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.dark.background,
  },

  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 12,
  },

  title: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: "800",
    fontStyle: "italic",
  },

  content: {
    padding: 16,
    gap: 16,
  },

  companyCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: 16,
    borderRadius: 18,
  },

  logo: {
    width: 65,
    height: 65,
    borderRadius: 16,
    marginRight: 14,
  },

  companyName: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },

  subtitle: {
    color: "rgba(255,255,255,.65)",
    marginTop: 4,
  },

  card: {
    backgroundColor: "rgba(255,255,255,.07)",
    borderRadius: 18,
    padding: 16,
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,.08)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  text: {
    color: "rgba(255,255,255,.7)",
    fontSize: 16,
    lineHeight: 24,
  },

  item: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 8,
  },

  link: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
});
