import { ColorsText } from "@/src/constants/text-colors";
import { colors } from "@/src/theme/color";
import { Feather } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { Canvas, Fill } from "@shopify/react-native-skia";
import {
  Dimensions,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { FontTool } from "./font-tool";

const window = Dimensions.get("window");

const width = window.width - 24;
const height = window.height - width;

type Props = {
  editor: Editor;
  onChange: React.Dispatch<React.SetStateAction<Editor>>;
};

export function TextTool({ editor, onChange }: Props) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{
        width: "100%",
        height: 35,
        backgroundColor: "#111",
        paddingVertical: 12,
      }}
    >
      {/* Input */}
      <TextInput
        value={editor.text}
        onChangeText={(text) =>
          onChange((prev) => ({
            ...prev,
            text,
          }))
        }
        multiline
        placeholder="Digite seu texto..."
        placeholderTextColor="#777"
        style={{
          marginHorizontal: 12,
          marginBottom: 10,
          padding: 12,
          borderRadius: 10,
          backgroundColor: "#333",
          color: "#fff",
          fontSize: 16,
        }}
      />

      {/* tamanho */}
      <View
        style={{
          alignItems: "flex-start",
          marginLeft: 15,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 16,
            marginBottom: 5,
          }}
        >
          Tamanho {editor.fontSize}
        </Text>

        <Slider
          style={{
            width: "90%",
            height: 40,
          }}
          minimumValue={20}
          maximumValue={100}
          value={editor.fontSize}
          onValueChange={(size) =>
            onChange((prev) => ({
              ...prev,
              fontSize: Math.round(size),
            }))
          }
          minimumTrackTintColor={colors.primary}
          maximumTrackTintColor="#555"
        />
      </View>

      {/* cores */}
      <Text
        style={{
          color: "#fff",
          marginLeft: 15,
          marginVertical: 8,
        }}
      >
        Cor do texto
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {ColorsText.map((item) => (
          <Pressable
            key={item}
            onPress={() =>
              onChange((prev) => ({
                ...prev,
                color: item,
              }))
            }
          >
            <View
              style={{
                width: 45,
                height: 45,
                borderRadius: 25,
                marginHorizontal: 8,
                borderWidth: editor.color === item ? 3 : 0,
                borderColor: "#fff",
                overflow: "hidden",
              }}
            >
              <Canvas
                style={{
                  flex: 1,
                }}
              >
                <Fill color={item} />
              </Canvas>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Fonts */}
      <FontTool editor={editor} onChange={onChange} />

      {/* alinhamento */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 15,
          gap: 25,
        }}
      >
        <Pressable
          onPress={() =>
            onChange((prev) => ({
              ...prev,
              align: "left",
            }))
          }
        >
          <Feather
            name="align-left"
            size={25}
            color={editor.align === "left" ? colors.primary : "#fff"}
          />
        </Pressable>

        <Pressable
          onPress={() =>
            onChange((prev) => ({
              ...prev,
              align: "center",
            }))
          }
        >
          <Feather
            name="align-center"
            size={25}
            color={editor.align === "center" ? colors.primary : "#fff"}
          />
        </Pressable>

        <Pressable
          onPress={() =>
            onChange((prev) => ({
              ...prev,
              align: "right",
            }))
          }
        >
          <Feather
            name="align-right"
            size={25}
            color={editor.align === "right" ? colors.primary : "#fff"}
          />
        </Pressable>
      </View>
      <View style={{ height: 55, width }} />
    </ScrollView>
  );
}
