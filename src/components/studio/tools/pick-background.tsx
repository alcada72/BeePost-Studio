import { backgrounds } from "@/src/constants/backgrounds";
import { colors } from "@/src/theme/color";
import { Feather } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { Canvas, Fill, LinearGradient, vec } from "@shopify/react-native-skia";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Dimensions, Pressable, ScrollView, Text, View } from "react-native";

const window = Dimensions.get("window");

const width = window.width;
const height = window.height;

type Props = {
  editor: Editor;
  onChange: React.Dispatch<React.SetStateAction<Editor>>;
};

export function PickerBackgroundStudio({ onChange, editor }: Props) {
  const [tab, setTab] = useState<"position" | "transform">("position");
  async function handlePickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (result.canceled) return;

    onChange((prev) => ({
      ...prev,
      background: {
        type: "image",
        uri: result.assets[0].uri,
        position: {
          x: 0,
          y: 0,
          z: 1,
        },
        scale: 1,
        rotation: 0,
        opacity: 1,
      },
    }));
  }

  return (
    <View
      style={{
        width: window.width,
        paddingVertical: 5,
        backgroundColor: "#cccccc22",
      }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          backgroundColor: undefined,
        }}
      >
        <ScrollView
          style={{
            backgroundColor: undefined,
          }}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <Pressable
            onPress={handlePickImage}
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              marginHorizontal: 8,
              overflow: "hidden",
              justifyContent: "center",
              display: "flex",
              borderWidth: 3,
              borderColor: "#fff",
              alignItems: "center",
            }}
          >
            <Feather name="image" size={15} color={colors.primary} />
          </Pressable>

          {backgrounds.map((item, index) => (
            <Pressable
              key={index}
              onPress={() =>
                onChange((prev) => ({
                  ...prev,
                  color: item.fontColor ? item.fontColor : prev.color,
                  background:
                    item.type === "solid"
                      ? {
                          type: "solid",
                          color: item.color ?? "#000",
                        }
                      : {
                          type: "gradient",
                          colors: item.colors ?? [],
                          start: { x: 0, y: 0 },
                          end: { x: width, y: height },
                        },
                }))
              }
            >
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  marginHorizontal: 8,
                  overflow: "hidden",
                }}
              >
                <Canvas style={{ flex: 1 }}>
                  {item.type === "solid" ? (
                    <Fill color={item.color} />
                  ) : (
                    <Fill>
                      <LinearGradient
                        start={vec(0, 0)}
                        end={vec(50, 50)}
                        colors={item.colors ?? []}
                      />
                    </Fill>
                  )}
                </Canvas>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        {editor.background.type === "image" && (
          <View
            style={{
              flexDirection: "row",
              marginHorizontal: 15,
              marginTop: 15,
              marginBottom: 10,
              backgroundColor: "#1f1f1f",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <Pressable
              onPress={() => setTab("position")}
              style={{
                flex: 1,
                paddingVertical: 10,
                alignItems: "center",
                backgroundColor:
                  tab === "position" ? colors.primary : "transparent",
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                Posição
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setTab("transform")}
              style={{
                flex: 1,
                paddingVertical: 10,
                alignItems: "center",
                backgroundColor:
                  tab === "transform" ? colors.primary : "transparent",
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                Transformação
              </Text>
            </Pressable>
          </View>
        )}

        {editor.background.type === "image" && (
          <View
            style={{
              marginHorizontal: 15,
            }}
          >
            {tab === "position" && (
              <>
                <Text style={{ color: "#fff" }}>
                  Posição (Horizontal) {editor.background.position.x}
                </Text>

                <Slider
                  minimumValue={-200}
                  maximumValue={200}
                  value={editor.background.position.x}
                  onValueChange={(x) =>
                    onChange((prev) => {
                      if (prev.background.type !== "image") return prev;
                      return {
                        ...prev,
                        background: {
                          ...prev.background,
                          position: {
                            ...prev.background.position,
                            x,
                          },
                        },
                      };
                    })
                  }
                  minimumTrackTintColor={colors.primary}
                />

                <Text style={{ color: "#fff" }}>
                  Posição (Vertical) {editor.background.position.y}
                </Text>

                <Slider
                  minimumValue={-200}
                  maximumValue={200}
                  value={editor.background.position.y}
                  onValueChange={(y) =>
                    onChange((prev) => {
                      if (prev.background.type !== "image") return prev;
                      return {
                        ...prev,
                        background: {
                          ...prev.background,
                          position: {
                            ...prev.background.position,
                            y,
                          },
                        },
                      };
                    })
                  }
                  minimumTrackTintColor={colors.primary}
                />
              </>
            )}

            {tab === "transform" && (
              <>
                <Text style={{ color: "#fff" }}>
                  Escala (Zom) {editor.background.scale}
                </Text>

                <View className="flex-row items-center gap-2 justify-between my-2">
                  <Feather name="zoom-out" size={15} color={"#ddd"} />
                  <Slider
                    minimumValue={0.5}
                    maximumValue={3}
                    step={0.05}
                    value={editor.background.scale}
                    onValueChange={(scale) =>
                      onChange((prev) => {
                        if (prev.background.type !== "image") return prev;
                        return {
                          ...prev,
                          background: {
                            ...prev.background,
                            scale,
                          },
                        };
                      })
                    }
                    minimumTrackTintColor={colors.primary}
                    style={{ flex: 1 }}
                  />
                  <Feather name="zoom-in" size={15} color={"#ccc"} />
                </View>

                <Text style={{ color: "#fff" }}>
                  Opacidade {editor.background.opacity}
                </Text>

                <Slider
                  minimumValue={0}
                  maximumValue={1}
                  step={0.01}
                  value={editor.background.opacity}
                  onValueChange={(opacity) =>
                    onChange((prev) => {
                      if (prev.background.type !== "image") return prev;
                      return {
                        ...prev,
                        background: {
                          ...prev.background,
                          opacity,
                        },
                      };
                    })
                  }
                  minimumTrackTintColor={colors.primary}
                />
              </>
            )}
          </View>
        )}

        <View style={{ height: 5, width }} />
      </ScrollView>
    </View>
  );
}
