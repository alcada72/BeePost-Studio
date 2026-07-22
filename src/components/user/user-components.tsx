import assetsPath from "@/src/constants/assets-path";
import { UserService } from "@/src/databases/services/user.service";
import { colors } from "@/src/theme/color";
import { Feather } from "@expo/vector-icons";
import * as FileSystem from "expo-file-system/legacy";
import * as ImagePicker from "expo-image-picker";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export function UserComponents() {
  const [loading, setLoading] = useState(false);
  const [showInfo, setshowInfo] = useState(false);
  const isFirstRender = useRef(true);
  const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions();
  const [user, setUser] = useState({
    id: undefined as number | undefined,
    name: "",
    username: "",
    avatar: "",
  });

  const { getUser, create, updateUser } = UserService();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = useCallback(
    async (userId = 1) => {
      const existingUser = await getUser(userId);

      if (!existingUser) return;
      isFirstRender.current = true;
      setUser((prev) => {
        if (
          prev.id === existingUser.id &&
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

  async function handleCreateOrUpdateUser() {
    setLoading(true);
    const { name, username, id, avatar } = user;
    try {
      if (id) {
        await updateUser(id, { name, username, avatar });
        return;
      }
      const data = await create({ name, username, avatar });

      if (data) {
        fetchUser(data.id);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const pickImage = async () => {
    if (!status?.granted) {
      requestPermission();
      Alert.alert("Permissão Necessaria", "Permissão a galeria necessario.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      try {
        const oldAvatar = user.avatar;

        const newAvatar = await saveAvatar(result.assets[0].uri);

        if (oldAvatar) {
          await deleteAvatar(oldAvatar);
        }

        setUser((prev) => ({
          ...prev,
          avatar: newAvatar,
        }));
      } catch (error) {
        console.log("Erro ao salvar avatar", error);
      }
    }
  };

  async function saveAvatar(uri: string) {
    const folder = `${FileSystem.documentDirectory}MaiaEdit/avatars`;

    const folderInfo = await FileSystem.getInfoAsync(folder);

    if (!folderInfo.exists) {
      await FileSystem.makeDirectoryAsync(folder, {
        intermediates: true,
      });
    }

    const extension = uri.split(".").pop() ?? "jpg";

    const newPath = `${folder}/avatar_${Date.now()}.${extension}`;

    await FileSystem.copyAsync({
      from: uri,
      to: newPath,
    });

    return newPath;
  }

  async function deleteAvatar(uri?: string) {
    if (!uri) return;

    const info = await FileSystem.getInfoAsync(uri);

    if (info.exists) {
      await FileSystem.deleteAsync(uri);
    }
  }

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!user.name.trim() || !user.username.trim()) return;

    const timeout = setTimeout(() => {
      handleCreateOrUpdateUser();
    }, 800);

    return () => clearTimeout(timeout);
  }, [user.name, user.username, user.avatar, user]);

  return (
    <View className="w-full p-4 rounded-lg bg-[rgba(255,255,255,.07)] my-4">
      <View className="flex-row items-center gap-2 ">
        <TouchableOpacity
          disabled={loading}
          activeOpacity={0.6}
          onPress={pickImage}
          style={{ width: 40, height: 40, borderRadius: 999999 }}
          className="border-2 border-primary  overflow-hidden"
        >
          <Image
            resizeMode="cover"
            source={user.avatar ? { uri: user.avatar } : assetsPath.avatar}
            className=" size-full object-cover"
          />
        </TouchableOpacity>

        <Pressable
          onPress={() => setshowInfo(!showInfo)}
          className="flex-1 flex-col items-start justify-center"
        >
          <Text numberOfLines={1} className="text-xl font-bold text-white">
            {user.name}
          </Text>
          <Text
            numberOfLines={1}
            className="text-lg -mt-2 font-medium text-white/90"
          >
            {user.username}
          </Text>
        </Pressable>
        <Pressable onPress={() => setshowInfo(!showInfo)}>
          <Feather
            name={showInfo ? "chevron-up" : "chevron-down"}
            color={colors.primary}
            size={24}
          />
        </Pressable>
      </View>
      {showInfo && (
        <View className="w-full gap-2 flex-col mt-2 items-start justify-center">
          <TextInput
            value={user.name}
            onChangeText={(name) => setUser((prev) => ({ ...prev, name }))}
            autoFocus={false}
            autoCorrect={false}
            autoCapitalize="words"
            placeholderTextColor={"#ddd"}
            className="text-white text-lg w-full bg-slate-500/15 rounded-lg p-3"
          />

          <TextInput
            value={user.username}
            onChangeText={(username) =>
              setUser((prev) => ({ ...prev, username }))
            }
            autoFocus={false}
            placeholderTextColor={"#ddd"}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Nome"
            className="text-white text-lg w-full bg-slate-500/15  rounded-lg p-3"
          />
        </View>
      )}
    </View>
  );
}
