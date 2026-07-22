import { FrasesCard } from "@/src/components/frases/frases-card";
import Frases, { FraseType } from "@/src/data/frases/Frases";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

const ItemSeparator = () => <View className="h-[1px] bg-gray-100/15 w-full" />;

export default function Page() {
  const router = useRouter();

  function handleckOpen(id: string) {
    router.push(`/(routes)/frases/${id}`);
  }

  return (
    <View className="flex-1">
      <View style={s.header}>
        <View className="flex-1 flex-row items-center">
          <Pressable onPress={() => router.back()}>
            <Feather size={30} name="chevron-left" color="#fff" />
          </Pressable>

          <Text className="text-primary font-bold italic text-4xl">Frases</Text>
        </View>
      </View>

      <FlatList<FraseType>
        data={Frases}
        contentContainerStyle={s.list}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <FrasesCard data={item} onCick={() => handleckOpen(item.id)} />
        )}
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
    marginRight: 6,
  },
  list: {
    marginHorizontal: 10,
    marginBottom: 16,
    backgroundColor: "rgba(255,255,255,.07)",
  },
});
