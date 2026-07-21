import { FONT_FILES } from "@/src/constants/fonts";
import { colors } from "@/src/theme/color";
import { Pressable, ScrollView, Text, View } from "react-native";

type Props = {
  editor: Editor;
  onChange: React.Dispatch<React.SetStateAction<Editor>>;
};

export function FontTool({ editor, onChange }: Props) {
  return (
    <View style={{ paddingVertical: 10 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginHorizontal: 16,
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "600",
          }}
        >
          Tipo de letra
        </Text>

        <Pressable
          onPress={() =>
            onChange((prev) => ({
              ...prev,
              fontStyle: prev.fontStyle === "normal" ? "italic" : "normal",
            }))
          }
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 10,
            backgroundColor:
              editor.fontStyle === "italic" ? colors.primary : "#1b1b1b",
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontStyle: "italic",
              fontWeight: "600",
            }}
          >
            Itálico
          </Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
        }}
      >
        {Object.keys(FONT_FILES).map((family) => {
          const active = family === editor.fontFamily;

          return (
            <Pressable
              key={family}
              onPress={() =>
                onChange((prev) => ({
                  ...prev,
                  fontFamily: family as Editor["fontFamily"],
                }))
              }
              style={{
                width: 85,
                height: 65,
                marginRight: 12,
                borderRadius: 18,
                backgroundColor: active ? colors.primary : "#1b1b1b",
                borderWidth: active ? 2 : 1,
                borderColor: active ? colors.primary : "#333",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: family,
                  color: "#fff",
                  fontSize: 24,
                }}
              >
                Aa
              </Text>

              <Text
                numberOfLines={1}
                style={{
                  fontFamily: family,
                  color: "#fff",
                  fontSize: 12,
                }}
              >
                {family}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
