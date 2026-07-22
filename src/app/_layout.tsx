import { useFonts } from "expo-font";
import * as Notifications from "expo-notifications";
import { router, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { initializeDatabase } from "../databases/init-databases";
import { scheduleFrasesNotifications } from "../services/notifications.service";
import "./global.css";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    Playfair: require("@/assets/fonts/PlayfairDisplay-Regular.ttf"),
    PlayfairItalic: require("@/assets/fonts/PlayfairDisplay-Italic.ttf"),

    Roboto: require("@/assets/fonts/Roboto-Regular.ttf"),
    RobotoItalic: require("@/assets/fonts/Roboto-Italic.ttf"),

    Poppins: require("@/assets/fonts/Poppins-Regular.ttf"),
    PoppinsItalic: require("@/assets/fonts/Poppins-Italic.ttf"),

    Montserrat: require("@/assets/fonts/Montserrat-Regular.ttf"),
    MontserratItalic: require("@/assets/fonts/Montserrat-Italic.ttf"),
    Oi: require("@/assets/fonts/Oi-Regular.ttf"),
    ArchivoBlack: require("@/assets/fonts/ArchivoBlack-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hide();
    }
  }, [loaded]);

  useEffect(() => {
    async function setupNotifications() {
      const { status } = await Notifications.requestPermissionsAsync();

      if (status === "granted") {
        await Notifications.setNotificationChannelAsync("frases", {
          name: "Frases diárias",
          importance: Notifications.AndroidImportance.HIGH,
        });
        await scheduleFrasesNotifications();
      }
    }

    setupNotifications();
  }, []);

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const id = response.notification.request.content.data.fraseId;

        if (id) {
          router.push(`/(routes)/frases/${id}`);
        }
      },
    );

    return () => subscription.remove();
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SQLiteProvider
        databaseName={"maiaDatabase.db"}
        onInit={initializeDatabase}
        useSuspense
      >
        <SafeAreaView
          style={{ flex: 1 }}
          edges={["top", "bottom", "left", "right"]}
        >
          <StatusBar style="light" backgroundColor="#000000" />

          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: "#000",
              },
            }}
          />
        </SafeAreaView>
      </SQLiteProvider>
    </GestureHandlerRootView>
  );
}
