import { HeaderHome } from "@/src/components/home/header-home";
import { TemplateCard } from "@/src/components/tamplete/templete-card";
import { UserComponents } from "@/src/components/user/user-components";
import TEMPLATES_PRONTOS from "@/src/data/template";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";

const numColumns = 2;

export default function Page() {
  const router = useRouter();

  return (
    <View className="flex-1">
      <HeaderHome />

      <FlatList
        ListHeaderComponent={<UserComponents />}
        data={TEMPLATES_PRONTOS}
        contentContainerStyle={s.list}
        renderItem={({ item }) => (
          <TemplateCard
            data={item}
            onSelect={(config) => {
              router.push({
                pathname: "/studio",
                params: { template: JSON.stringify(config) },
              });
            }}
          />
        )}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        numColumns={numColumns}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
      />
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    justifyContent: "space-between",
    marginBottom: 6,
  },
  list: {
    padding: 7,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
