import { AnimatedSplashOverlay } from "example/src/components/animated-icon.web";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import { initializeDatabase } from "../../database/database";
import RootNavigator from "../../navigation/RootNavigator";
import * as Application from "expo-application";
import * as FileSystem from "expo-file-system";

SplashScreen.preventAutoHideAsync();

export default function App() {
  useEffect(() => {
       console.log("APP ID:", Application.applicationId);
       console.log("FILES:", FileSystem.documentDirectory);
    async function prepare() {
      try {
        await initializeDatabase();
      } catch (e) {
        console.error(e);
      } finally {
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  return (
    <>
      <SafeAreaProvider
        initialMetrics={initialWindowMetrics}
        style={{ flex: 1 }}
      >
        <AnimatedSplashOverlay />
        <RootNavigator />
      </SafeAreaProvider>
    </>
  );
}
