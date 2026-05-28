import { registerRootComponent } from "expo";
import App from "./_layout";

import { Text, View } from "react-native";

export default function index() {
  registerRootComponent(App);
  return (
    <View>
      <Text>index</Text>
    </View>
  );
}
