import { FooterStudio } from "@/src/components/studio/footer";
import { HeaderStudio } from "@/src/components/studio/header";
import { StudioCanava } from "@/src/components/studio/studioCanvas";
import { StudioTools } from "@/src/components/studio/tools/studio-tools";
import { FONT_FILES } from "@/src/constants/fonts";
import { ColorsText } from "@/src/constants/text-colors";
import { UserService } from "@/src/databases/services/user.service";
import { colors } from "@/src/theme/color";
import { Tools } from "@/src/types/tools";
import { Feather } from "@expo/vector-icons";
import { useFont } from "@shopify/react-native-skia";
import * as FileSystem from "expo-file-system/legacy";
import * as MediaLibrary from "expo-media-library";
import { usePermissions } from "expo-media-library";
import * as Notifications from "expo-notifications";
import { useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  Text,
  Vibration,
  View,
} from "react-native";
import ViewShot from "react-native-view-shot";

const width = 336;
const height = 366;

const actions: {
  id: string;
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
}[] = [
  { id: "none", icon: "x-circle", label: "" },
  { id: "text", icon: "type", label: "Texto" },
  { id: "background", icon: "image", label: "Fundo" },
  { id: "emoji", icon: "smile", label: "Emoji" },
];

// Centralizando as constantes de layout do Header do perfil
const AVATAR_SIZE = 25;
const AVATAR_X = width * 0.3;
const AVATAR_Y = height * 0.8;
const NAME_X = 130;
const NAME_Y = height * 0.8 + 11;
const USER_NAME_X = 130;
const USER_NAME_Y = height * 0.8 + 24;

export default function Page() {
  const { template } = useLocalSearchParams<{ template?: string }>();
  const viewShot = useRef<ViewShot>(null);
  const [permissionResponse, requestPermission] = usePermissions();

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    name: "",
    username: "",
    avatar: "",
  });

  const { getUser } = UserService();

  const [editor, setEditor] = useState<Editor>(() => {
    if (template) {
      try {
        return JSON.parse(template);
      } catch (error) {
        console.log("Erro ao parsear template recebido:", error);
      }
    }

    return {
      text: "Escreva algo aqui",
      fontSize: 28,
      color: ColorsText[0],
      fontFamily: "Playfair",
      fontStyle: "normal",
      opacity: 1,
      rotation: 0,
      align: "center",
      userPosition: {
        AVATAR_SIZE,
        AVATAR_X,
        AVATAR_Y,
        NAME_X,
        NAME_Y,
        USER_NAME_X,
        USER_NAME_Y,
      },
      scale: 1,
      x: 30,
      y: height * 0.5,
      background: {
        type: "solid",
        color: "#000",
      },
    };
  });

  console.log(editor);

  const [tool, setTool] = useState<Tools>("none");

  const playfairNormal = useFont(FONT_FILES.Playfair.normal, editor.fontSize);

  const playfairItalic = useFont(FONT_FILES.Playfair.italic, editor.fontSize);

  const robotoNormal = useFont(FONT_FILES.Roboto.normal, editor.fontSize);

  const robotoItalic = useFont(FONT_FILES.Roboto.italic, editor.fontSize);

  const poppinsNormal = useFont(FONT_FILES.Poppins.normal, editor.fontSize);
  const poppinsItalic = useFont(FONT_FILES.Poppins.italic, editor.fontSize);

  const montserrat = useFont(FONT_FILES.Montserrat.normal, editor.fontSize);
  const montserratItalic = useFont(
    FONT_FILES.Montserrat.italic,
    editor.fontSize,
  );

  const oiNormal = useFont(FONT_FILES.Oi.normal, editor.fontSize);
  const archivoBlackNormal = useFont(
    FONT_FILES.ArchivoBlack.normal,
    editor.fontSize,
  );

  const font = {
    Playfair: {
      normal: playfairNormal,
      italic: playfairItalic,
    },
    Roboto: {
      normal: robotoNormal,
      italic: robotoItalic,
    },
    Poppins: {
      normal: poppinsNormal,
      italic: poppinsItalic,
    },
    Montserrat: {
      normal: montserrat,
      italic: montserratItalic,
    },
    Oi: {
      normal: oiNormal,
      italic: null,
    },
    ArchivoBlack: {
      normal: archivoBlackNormal,
      italic: null,
    },
  }[editor.fontFamily]?.[editor.fontStyle];

  async function HandleSave() {
    if (!viewShot.current) return;
    setLoading(true);
    Keyboard.dismiss();
    if (permissionResponse?.status !== "granted") {
      const permission = await requestPermission();

      if (!permission.granted) {
        Alert.alert(
          "Permissão necessária",
          "É necessário permitir o acesso à galeria.",
        );
        return;
      }
    }

    if (viewShot && viewShot.current) {
      try {
        const uri = await viewShot.current.capture?.();

        const fileUri =
          FileSystem.documentDirectory + `maia-edit-${Date.now()}.png`;

        await FileSystem.moveAsync({
          from: uri!,
          to: fileUri,
        });

        const asset = await MediaLibrary.createAssetAsync(fileUri);

        const albumName = "Maia Edit";

        const album = await MediaLibrary.getAlbumAsync(albumName);

        if (album) {
          await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
        } else {
          await MediaLibrary.createAlbumAsync(albumName, asset, false);
        }

        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Imagem salva",
            body: "Imagem salva com sucesso!",
            data: {},
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 0.1,
            repeats: false,
          },
        });
        Vibration.vibrate();
      } catch (error) {
        console.log("erro na captura", error);
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Erro ao salvar",
            body: "correu um erro ao salvar a imagem",
            data: {},
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: 0.1,
            repeats: false,
          },
        });
      } finally {
        setLoading(false);
      }
    }
  }

  const fetchUser = useCallback(
    async (userId = 1) => {
      const existingUser = await getUser(userId);

      if (!existingUser) return;

      setUser((prev) => {
        if (
          prev.name === existingUser.name &&
          prev.username === existingUser.username &&
          prev.avatar === existingUser.avatar
        ) {
          return prev;
        }

        return existingUser;
      });
    },
    [getUser],
  );

  useEffect(() => {
    fetchUser();
  }, []);

  const handleToolChange = (tool: string) => {
    if (
      tool === "text" ||
      tool === "background" ||
      tool === "none" ||
      tool === "emoji"
    ) {
      setTool(tool);
    }
  };

  if (!font)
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
        <Text className="font-semibold text-4xl text-white">
          Carregando Studio
        </Text>
        <ActivityIndicator size={"large"} color={colors.primary} />
      </View>
    );

  return (
    <View className="flex-1">
      {/* Header */}
      <HeaderStudio disable={loading} save={HandleSave} />

      {/* Canvas */}
      <StudioCanava
        font={font}
        editor={editor}
        viewShotRef={viewShot}
        user={user}
      />

      {/* Ferramentas do studio */}
      <StudioTools tool={tool} editor={editor} setEditor={setEditor} />

      {/* Rodapé do studio */}
      <FooterStudio
        active={tool}
        onChange={handleToolChange}
        actions={actions}
      />

      {loading && (
        <View className=" flex-1 gap-4 items-center justify-center absolute bg-black/40 size-full">
          <Text className="font-semibold text-4xl text-white">Salvando</Text>
          <ActivityIndicator size={"large"} color={colors.primary} />
        </View>
      )}
    </View>
  );
}
