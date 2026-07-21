import { colors } from "@/src/theme/color";
import { Feather } from "@expo/vector-icons";
import { usePreventRemove } from "@react-navigation/native";
import { useNavigation, useRouter } from "expo-router";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";
type Props = {
  disable: boolean;
  save: () => void;
};

export function HeaderStudio({ save, disable }: Props) {
  const navigation = useNavigation();
  const router = useRouter();

  usePreventRemove(true, ({ data }) => {
    Alert.alert("Sair do Studio", "Tem certeza que deseja sair?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Sair",
        style: "destructive",
        onPress: () => navigation.dispatch(data.action),
      },
    ]);
  });

  return (
    <View
      style={{
        height: 50,
        flexDirection: "row",
        alignItems: "center",
        marginRight: 6,
      }}
    >
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Pressable onPress={() => router.back()}>
          <Feather size={30} name="chevron-left" color="#fff" />
        </Pressable>

        <Text className="text-primary font-bold italic text-4xl">Studio</Text>
      </View>

      <Pressable disabled={disable} onPress={save}>
        {disable ? (
          <ActivityIndicator size={"small"} color={colors.primary} />
        ) : (
          <Feather size={30} name="save" color="#1b4" />
        )}
      </Pressable>
    </View>
  );
}
