import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { View } from "react-native";
import { getVaultMetadata } from "../services/auth/authService";

import { Image } from "expo-image";
import { useState } from "react";
import { Dimensions, StyleSheet } from "react-native";
import Animated, { Easing, Keyframe } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const INITIAL_SCALE_FACTOR = Dimensions.get("screen").height / 90;
const DURATION = 600;

const keyframe = new Keyframe({
  0: {
    transform: [{ scale: INITIAL_SCALE_FACTOR }],
  },
  100: {
    transform: [{ scale: 1 }],
    easing: Easing.elastic(0.7),
  },
});

const logoKeyframe = new Keyframe({
  0: {
    transform: [{ scale: 1.3 }],
    opacity: 0,
  },
  40: {
    transform: [{ scale: 1.3 }],
    opacity: 0,
    easing: Easing.elastic(0.7),
  },
  100: {
    opacity: 1,
    transform: [{ scale: 1 }],
    easing: Easing.elastic(0.7),
  },
});

const glowKeyframe = new Keyframe({
  0: {
    transform: [{ rotateZ: "0deg" }],
  },
  100: {
    transform: [{ rotateZ: "7200deg" }],
  },
});

export function AnimatedIcon() {
  return (
    <View style={styles.iconContainer}>
      <Animated.View
        entering={glowKeyframe.duration(60 * 1000 * 4)}
        style={styles.glow}
      >
        <Image
          style={styles.glow}
          source={require("@/assets/images/revaultLogo.png")}
        />
      </Animated.View>

      <Animated.View
        entering={keyframe.duration(DURATION)}
        style={styles.background}
      />
      <Animated.View
        style={styles.imageContainer}
        entering={logoKeyframe.duration(DURATION)}
      >
        <Image
          style={styles.image}
          source={require("@/assets/images/revaultLogo.png")}
        />
      </Animated.View>
    </View>
  );
}

export default function SplashScreen() {
  const navigation = useNavigation<any>();
  console.log("SplashScreen running");

  useEffect(() => {
    const init = async () => {
      // TODO:
      // Check SecureStore for vault metadata
      const metadata = await getVaultMetadata();
      console.log("Splash metadata:", metadata);

      const vaultExists = !!metadata;

      if (!vaultExists) {
        navigation.replace("CreateVault");
      } else {
        navigation.replace("Unlock");
      }
    };

    init();
  }, []);

  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const splashKeyframe = new Keyframe({
    0: {
      transform: [{ scale: INITIAL_SCALE_FACTOR }],
      opacity: 1,
    },
    20: {
      opacity: 1,
    },
    70: {
      opacity: 0,
      easing: Easing.elastic(0.7),
    },
    100: {
      opacity: 0,
      transform: [{ scale: 1 }],
      easing: Easing.elastic(0.7),
    },
  });

  return (
    <Animated.View
      entering={splashKeyframe.duration(DURATION).withCallback((finished) => {
        "worklet";
        if (finished) {
          scheduleOnRN(setVisible, false);
        }
      })}
      style={styles.backgroundSolidColor}
    />
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  glow: {
    width: 120,
    height: 120,
    // experimental_backgroundImage: `linear-gradient(180deg, #8cc0f0, #3a8edd)`,
    position: "absolute",
    borderRadius: 40,
    backgroundColor: "#0cc0df",
    opacity: 0.1,
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 128,
    height: 128,
    zIndex: 100,
  },
  image: {
    position: "absolute",
    width: 100,
    height: 100,
  },
  background: {
    borderRadius: 40,
    // experimental_backgroundImage: `linear-gradient(180deg, #3C9FFE, #0274DF)`,
    backgroundColor: "#ffffff",
    width: 60,
    height: 60,
    position: "absolute",
  },
  backgroundSolidColor: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#0cc0df",
    zIndex: 1000,
  },
});
