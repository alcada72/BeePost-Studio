import Frases from "@/src/data/frases/Frases";
import { colors } from "@/src/theme/color";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Clipboard,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  ToastAndroid,
  View,
} from "react-native";

const ItemSeparator = () => <View className="h-[1px] bg-gray-100/15 w-full" />;

export default function Page() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const frases = Frases.find((f) => f.id === id);

  const copyToClipboard = (text: string) => {
    Clipboard.setString(text);
    ToastAndroid.show("Copiado na area de trabalho", ToastAndroid.SHORT);
  };

  const renderItem = ({ item }: { item: { text: string } }, index: number) => (
    <View className="py-3 flex-row gap-2 items-center ">
      <Text className="text-text-primary/50 text-md font-bold">
        {index + 1}
      </Text>
      <Text className="m-0 p-0 text-text-primary text-wrap w-full flex-1 text-lg font-semibold">
        {item.text}
      </Text>
      <Pressable
        onPress={() => copyToClipboard(item.text)}
        className="p-1 rounded-md border border-gray-400/80"
      >
        <Feather name="clipboard" size={15} color={colors.primary} />
      </Pressable>
    </View>
  );

  if (!frases)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.dark.background,
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <Text className="font-semibold text-4xl text-white">{id}</Text>
        <ActivityIndicator size={"large"} color={colors.primary} />
      </View>
    );

  return (
    <View className="flex-1">
      <View style={s.header}>
        <View className="flex-1 flex-row items-center">
          <Pressable onPress={() => router.back()}>
            <Feather size={30} name="chevron-left" color="#fff" />
          </Pressable>

          <Text className="text-primary font-bold italic text-4xl">
            {frases?.id}
          </Text>
        </View>

        <Pressable>
          <Feather
            onPress={() => router.push(`/(routes)/frases/frase/${id}`)}
            name="shuffle"
            size={24}
            color={colors.primary}
          />
        </Pressable>
      </View>

      <FlatList
        data={frases?.frases}
        contentContainerStyle={s.list}
        keyExtractor={(item, index) =>
          item.text?.toString() || index.toString()
        }
        renderItem={({ item, index }) => renderItem({ item: item }, index)}
        ItemSeparatorComponent={ItemSeparator}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        keyboardShouldPersistTaps="handled"
        overScrollMode="never"
      />
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginRight: 6,
  },
  list: {
    padding: 7,
  },
});
