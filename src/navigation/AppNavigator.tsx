import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";

import homescreen from "../screens/homescreen";
import dailyscorescreen from "../screens/dailyscorescreen";
import monthlyscorescreen from "../screens/monthlyscorescreen";
import loginscreen from "../screens/loginscreen";
import screentimescreen from "../screens/screentimescreen";
import detoxactivityscreen from "../screens/detoxactivityscreen";
import settingscreen from "../screens/settingscreen";
import usagestatscreen from "../screens/usagestatscreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="DailyScore" component={DailyScoreScreen} />
        <Stack.Screen name="MonthlyScore" component={MonthlyScoreScreen} />
        <Stack.Screen name="ScreenTime" component={ScreenTimeScreen} />
        <Stack.Screen name="DetoxActivity" component={DetoxActivityScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="UsageStats" component={UsageStatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
