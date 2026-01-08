import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";

export default function RootLayout() {
  const [loaded] = useFonts({
    "Graphik-Bold": require("../assets/fonts/Graphik-Bold-Trial.otf"),
    "Graphik-Extralight": require("../assets/fonts/Graphik-Extralight-Trial.otf"),
    "Graphik-Light": require("../assets/fonts/Graphik-Light-Trial.otf"),
    "Graphik-Medium": require("../assets/fonts/Graphik-Medium-Trial.otf"),
    "Graphik-Regular": require("../assets/fonts/Graphik-Regular-Trial.otf"),
    "Graphik-Semibold": require("../assets/fonts/Graphik-Semibold-Trial.otf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
