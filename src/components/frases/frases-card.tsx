import { FraseType } from "@/src/data/frases";
import { colors } from "@/src/theme/color";
import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export function FrasesCard({
  data,
  onCick,
}: {
  data: FraseType;
  onCick: () => void;
}) {
  return (
    <Pressable
      onPress={onCick}
      className="flex-row items-center justify-between p-3 bg-gray-800/30"
    >
      <View className="flex-col items-start justify-center">
        <Text className="text-lg font-bold text-text-primary ">{data.id}</Text>
        <Text className="text-base text-text-primary/65">
          {data.frases.length} Frases
        </Text>
      </View>
      <Feather name="chevron-right" size={20} color={colors.primary} />
    </Pressable>
  );
}
