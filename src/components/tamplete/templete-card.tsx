import assetsPath from "@/src/constants/assets-path";
import { TemplatePronto } from "@/src/data/template";
import { colors } from "@/src/theme/color";
import { FontAwesome } from "@expo/vector-icons";
import React, { useState } from "react";
import { Dimensions, Image, Pressable, StyleSheet, View } from "react-native";

const numColumns = 2;
const ITEM_WIDTH = Dimensions.get("window").width / numColumns - 12;

type Props = {
  data: TemplatePronto;
  onSelect: (config: Editor) => void; // 👈 1. Nova prop para injetar o template no editor principal
};

export function TampleteCard({ data, onSelect }: Props) {
  const [favorite, setfavorite] = useState(false);

  return (
    <Pressable style={s.item} onPress={() => onSelect(data.config)}>
      <Image
        style={[s.image]}
        source={data.thumbnail ? data.thumbnail : assetsPath.avatar}
        resizeMode="cover"
      />
      <View
        style={[
          {
            position: "absolute",
            borderWidth: 0,
            width: ITEM_WIDTH,
            height: "100%",
            top: 0,
            left: 0,
            zIndex: 10,
            backgroundColor: "rgba(0,0,0,0.2)",
            alignItems: "flex-end",
            padding: 6,
          },
        ]}
      >
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            setfavorite(!favorite);
          }}
          className="rounded-full bg-black/60 size-9 flex items-center justify-center"
        >
          <FontAwesome
            name={favorite ? "star" : "star-o"}
            color={colors.primary}
            size={20}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  item: {
    width: ITEM_WIDTH,
    backgroundColor: "#111",
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
    borderColor: colors.primary,
  },
  image: {
    width: "100%",
    height: ITEM_WIDTH,
    zIndex: 1,
  },
});
