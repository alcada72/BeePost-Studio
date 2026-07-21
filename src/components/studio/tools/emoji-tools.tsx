import { Pressable, ScrollView, Text, View } from "react-native";

type Props = {
  onChange: React.Dispatch<React.SetStateAction<Editor>>;
};

const emojis = [
  "😀",
  "😂",
  "😍",
  "😎",
  "🔥",
  "❤️",
  "⭐",
  "✨",
  "🎉",
  "🚀",
  "💡",
  "🌈",
  "☀️",
  "🌙",
  "🍕",
  "🎵",
  "👑",
  "💎",
];

export function EmojiTool({ onChange }: Props) {
  function addEmoji(emoji: string) {
    onChange((prev) => ({
      ...prev,
      text: prev.text + " " + emoji,
    }));
  }

  return (
    <View
      style={{
        height: 100,
        backgroundColor: "#111",
        borderTopWidth: 1,
        borderColor: "#333",
        paddingVertical: 10,
      }}
    >
      <Text
        style={{
          color: "#fff",
          fontSize: 14,
          marginLeft: 12,
          marginBottom: 8,
        }}
      >
        Emojis
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {emojis.map((emoji) => (
          <Pressable
            key={emoji}
            onPress={() => addEmoji(emoji)}
            style={{
              width: 45,
              height: 45,
              borderRadius: 22,
              backgroundColor: "#222",
              alignItems: "center",
              justifyContent: "center",
              marginHorizontal: 5,
            }}
          >
            <Text
              style={{
                fontSize: 28,
              }}
            >
              {emoji}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
