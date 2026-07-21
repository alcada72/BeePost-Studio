import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
type Props = {
  active: string;
  onChange: (tool: string) => void;
  actions: {
    id: string;
    icon: React.ComponentProps<typeof Feather>["name"];
    label: string;
  }[];
};

export function FooterStudio({ actions, onChange, active }: Props) {
  return (
    <View
      style={{
        height: 50,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        borderTopWidth: 1,
        borderColor: "#333",
      }}
    >
      {actions.map((item) => (
        <Pressable
          key={item.label}
          onPress={() => onChange(item.id)}
          style={{ alignItems: "center" }}
        >
          <Feather
            name={item.icon}
            size={24}
            color={active === item.id ? "#eab308" : "#fff"}
          />
          {item.label && (
            <Text style={{ color: "#fff", fontSize: 11 }}>{item.label}</Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}
