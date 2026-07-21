import { FONT_FILES } from "@/src/constants/fonts";
import { User } from "@/src/types/user";
import {
  Blur,
  Canvas,
  Fill,
  Group,
  LinearGradient,
  Path,
  SkFont,
  Skia,
  Image as SkiaImage,
  Text as TextSkia,
  useFont,
  useImage,
  vec,
} from "@shopify/react-native-skia";
import React, { useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import ViewShot from "react-native-view-shot";

type Props = {
  editor: any; // Ajuste para o seu tipo Editor
  viewShotRef: React.RefObject<ViewShot | null>;
  font: SkFont;
  user: Omit<User, "id">;
};

// 1. Novas dimensões de alta resolução (4:5)
const STUDIO_WIDTH = 900;
const STUDIO_HEIGHT = 1125;
const VISUAL_PREVIEW_WIDTH = 336; // O tamanho que você tinha antes para a UI

export function StudioCanava({ editor, viewShotRef, font, user }: Props) {
  const { width: windowWidth } = useWindowDimensions();
  const placeholder = "Escreva algo aqui";

  // Calcula a escala para o preview caber na tela do celular (Ex: ~0.37)
  const previewScale = useMemo(() => {
    // Usa 336 ou baseia-se na largura da tela com margens
    const targetWidth =
      windowWidth < 360 ? windowWidth - 32 : VISUAL_PREVIEW_WIDTH;
    return targetWidth / STUDIO_WIDTH;
  }, [windowWidth]);

  const avatar = useImage(user.avatar, (error) =>
    console.log("Erro ao carregar avatar", error),
  );

  const imageBg = useImage(
    editor.background.type === "image" ? editor.background.uri : null,
    (error) => console.log("Erro ao carregar avatar", error),
  );

  // Aumentei um pouco as fontes do header para acompanhar a nova resolução
  const nameFont = useFont(FONT_FILES.Poppins.normal, 36);
  const usernameFont = useFont(FONT_FILES.Poppins.normal, 26);

  const avatarClipPath = useMemo(() => {
    const path = Skia.Path.Make();
    const radius = editor.userPosition.AVATAR_SIZE / 2;

    path.addCircle(
      editor.userPosition.AVATAR_X + radius,
      editor.userPosition.AVATAR_Y + radius,
      radius,
    );
    return path;
  }, [editor.userPosition]);

  const getX = (line: string) => {
    const width = font.measureText(line).width;
    switch (editor.align) {
      case "left":
        return editor.x;
      case "center":
        return (STUDIO_WIDTH - width) / 2;
      case "right":
        return STUDIO_WIDTH - width - editor.x;
    }
  };

  const lines = useMemo(() => {
    if (!font) return [];
    const maxWidth = STUDIO_WIDTH - 120; // Mais margem para a nova resolução
    const result: string[] = [];
    let line = "";
    const words = editor.text.split(" ");

    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (font.measureText(test).width <= maxWidth) {
        line = test;
      } else {
        if (line) result.push(line);
        if (font.measureText(word).width > maxWidth) {
          let current = "";
          for (const char of word) {
            const testChar = current + char;
            if (font.measureText(testChar).width <= maxWidth) {
              current = testChar;
            } else {
              result.push(current);
              current = char;
            }
          }
          line = current;
        } else {
          line = word;
        }
      }
    }
    if (line) result.push(line);
    return result;
  }, [editor.text, font]);

  const lineHeight = editor.fontSize + 12;
  const totalHeight = lines.length * lineHeight;

  const startY = useMemo(() => {
    return Math.min(editor.y, STUDIO_HEIGHT - totalHeight - 100);
  }, [editor.y, totalHeight]);

  const headerColor = useMemo(() => {
    if (editor.background.type === "image") {
      return "#fff";
    }

    if (editor.background.type === "solid") {
      if (!editor.background.color.startsWith("#")) return "#FFFFFF";

      const hex = editor.background.color.replace("#", "");

      if (hex.length === 3 || hex.length === 6) {
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        const yiq = (r * 299 + g * 587 + b * 114) / 1000;
        return yiq >= 128 ? "#121212" : "#FFFFFF";
      }
    }

    return "#121212";
  }, [editor.background]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View
        style={{
          width: STUDIO_WIDTH * previewScale,
          height: STUDIO_HEIGHT * previewScale,
          alignSelf: "center",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <ViewShot
          ref={viewShotRef}
          options={{
            result: "tmpfile",
            quality: 1,
            format: "jpg",
            width: STUDIO_WIDTH,
            height: STUDIO_HEIGHT,
          }}
          style={[styles.viewShot, { transform: [{ scale: previewScale }] }]}
        >
          <Canvas style={{ width: STUDIO_WIDTH, height: STUDIO_HEIGHT }}>
            {/* Backgrounds */}
            {editor.background.type === "solid" ? (
              <Fill color={editor.background.color} />
            ) : editor.background.type === "gradient" ? (
              <Fill>
                <LinearGradient
                  start={vec(
                    editor.background.start.x,
                    editor.background.start.y,
                  )}
                  end={vec(editor.background.end.x, editor.background.end.y)}
                  colors={editor.background.colors}
                />
              </Fill>
            ) : editor.background.type === "image" ? (
              <>
                {imageBg && (
                  <Group>
                    <Blur blur={20} />
                    <SkiaImage
                      image={imageBg}
                      x={-50}
                      y={-50}
                      width={STUDIO_WIDTH + 100}
                      height={STUDIO_HEIGHT + 100}
                      fit="cover"
                    />
                    <Fill color="rgba(0,0,0,0.4)" />
                  </Group>
                )}

                {imageBg && (
                  <Group
                    transform={[
                      { translateX: editor.background.position.x },
                      { translateY: editor.background.position.y },
                      { scale: editor.background.scale },
                    ]}
                  >
                    <SkiaImage
                      image={imageBg}
                      width={STUDIO_WIDTH}
                      height={STUDIO_HEIGHT}
                      opacity={editor.background.opacity}
                      fit="contain"
                    />
                  </Group>
                )}
              </>
            ) : null}

            {imageBg && (
              <Fill>
                <LinearGradient
                  start={vec(0, STUDIO_HEIGHT * 0.4)}
                  end={vec(0, STUDIO_HEIGHT)}
                  colors={[
                    "rgba(0, 0, 0, 0.0)",
                    "rgba(0, 0, 0, 0.2)",
                    "rgba(0, 0, 0, 0.8)",
                    "rgba(0, 0, 0,1)",
                  ]}
                />
              </Fill>
            )}

            {/* Header (Perfil) */}
            <Group>
              <Group clip={avatarClipPath}>
                {avatar ? (
                  <SkiaImage
                    image={avatar}

                    x={editor.userPosition.AVATAR_X}

                    y={editor.userPosition.AVATAR_Y}

                    width={editor.userPosition.AVATAR_SIZE}

                    height={editor.userPosition.AVATAR_SIZE}

                    fit="cover"
                  />
                ) : (
                  <Path path={avatarClipPath} color="#444" />
                )}
              </Group>

              {nameFont && (
                <TextSkia
                  x={editor.userPosition.NAME_X}

                  y={editor.userPosition.NAME_Y}

                  text={user.name}

                  color={headerColor}

                  font={nameFont}
                />
              )}

              {usernameFont && (
                <TextSkia
                  x={editor.userPosition.USER_NAME_X}

                  y={editor.userPosition.USER_NAME_Y}

                  text={user.username}

                  color={headerColor}

                  font={usernameFont}
                />
              )}
            </Group>

            {/* Área de Texto */}

            <Group
              origin={vec(editor.x, startY)}

              transform={[{ scale: editor.scale }, { rotate: editor.rotation }]}
            >
              {editor.text.length > 0 ? (
                lines.map((line, index) => (
                  <TextSkia
                    key={index}

                    x={getX(line)}

                    y={startY + index * lineHeight}

                    text={line}

                    color={editor.color}

                    font={font}
                  />
                ))
              ) : (
                <TextSkia
                  x={(STUDIO_WIDTH - font.measureText(placeholder).width) / 2}

                  y={STUDIO_HEIGHT / 2}

                  text={placeholder}

                  color="rgba(0, 0, 0, 0.2)"

                  font={font}
                />
              )}
            </Group>
          </Canvas>
        </ViewShot>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingVertical: 12,
  },
  viewShot: {
    width: STUDIO_WIDTH,
    height: STUDIO_HEIGHT,
    backgroundColor: "black",
    // Sombras
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
});
