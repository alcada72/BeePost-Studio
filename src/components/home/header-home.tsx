import { colors } from "@/src/theme/color";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export function HeaderHome() {
  const router = useRouter();
  return (
    <View className="flex-row w-full justify-between items-center p-2 bg-primary/20 ">
      <Text className="text-3xl font-bold text-primary shadow-yellow-400 shadow-2xl ">
        BeePost
      </Text>
      <View className="flex-row items-center justify-center gap-5">
        <Pressable
          className="flex items-center justify-center "
          onPress={() => router.navigate("/(routes)/frases")}
        >
          <FontAwesome size={25} color={colors.primary} name="list-alt" />
        </Pressable>

        <Pressable
          className="flex items-center justify-center "
          onPress={() => router.navigate("/(routes)/about")}
        >
          <FontAwesome size={25} color={colors.primary} name="info-circle" />
        </Pressable>

        <Pressable
          className="flex-row hidden  bg-primary rounded-2xl p-2 py-1 gap-2"
          onPress={() => router.navigate("/(routes)/studio")}
        >
          <FontAwesome size={20} color={"#111"} name="edit" />
          <Text className="text-base">Novo Projecto</Text>
        </Pressable>
      </View>
    </View>
  );
}
