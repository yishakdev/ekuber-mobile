import { useEffect, useCallback } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { NavigationContainer } from "@react-navigation/native";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";

import RootNavigator from "./src/navigation/RootNavigator";
import { storage } from "./src/utils";
import { en, am } from "./src/languages";
import { firebaseConfig } from "./src/config";
import { reducer, initialState, StateProvider } from "./src/context";

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default function App() {
  const [fontsLoaded] = useFonts({
    "RobotoCondensed-Bold": require("./src/assets/fonts/RobotoCondensed-Bold.ttf"),
    "RobotoCondensed-BoldItalic": require("./src/assets/fonts/RobotoCondensed-BoldItalic.ttf"),
    "RobotoCondensed-Italic": require("./src/assets/fonts/RobotoCondensed-Italic.ttf"),
    "RobotoCondensed-Light": require("./src/assets/fonts/RobotoCondensed-Light.ttf"),
    "RobotoCondensed-LightItalic": require("./src/assets/fonts/RobotoCondensed-LightItalic.ttf"),
    "RobotoCondensed-Regular": require("./src/assets/fonts/RobotoCondensed-Regular.ttf"),
  });

  useEffect(() => {
    async function prepare() {
      await SplashScreen.preventAutoHideAsync();
    }
    prepare();

    async function initLanguage() {
      const language = await storage.getItemFromStorage("language");

      i18n.use(initReactI18next).init({
        compatibilityJSON: "v3",
        resources: {
          en: {
            translation: en,
          },
          am: {
            translation: am,
          },
        },
        lng: language,
        fallbackLng: "en",

        interpolation: {
          escapeValue: false,
        },
      });
    }
    initLanguage();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <StateProvider initialState={initialState} reducer={reducer}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </StateProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
