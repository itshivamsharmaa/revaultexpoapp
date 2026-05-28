import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import CreateVaultScreen from "../screens/auth/CreateVaultScreen";
import UnlockScreen from "../screens/auth/UnlockScreen";
import DashboardScreen from "../screens/vault/DashboardScreen";

import AddPasswordScreen from "screens/vault/AddPasswordScreen";
import { RootStackParamList } from "../types/navigation";

import EditPasswordScreen from "screens/vault/EditPasswordScreen";
import PasswordDetailScreen from "../screens/vault/PasswordDetailScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />

        <Stack.Screen name="CreateVault" component={CreateVaultScreen} />

        <Stack.Screen name="Unlock" component={UnlockScreen} />

        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="AddPassword" component={AddPasswordScreen} />

        <Stack.Screen name="SavedDetail" component={PasswordDetailScreen} />

        <Stack.Screen name="EditPassword" component={EditPasswordScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
