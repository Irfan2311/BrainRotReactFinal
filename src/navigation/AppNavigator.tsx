import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";

import homescreen from "../screens/homescreen";
import dailyscorescreen from "../screens/DailyScoreScreen";
import monthlyscorescreen from "../screens/MonthlyPerformanceScreen";
import loginscreen from "../screens/loginscreen";
import screentimescreen from "../screens/screentimescreen";
import detoxactivityscreen from "../screens/detoxactivityscreen";
import settingscreen from "../screens/settingscreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Login" component={loginscreen} />
        <Stack.Screen name="Home" component={homescreen} />
        <Stack.Screen name="DailyScore" component={dailyscorescreen} />
        <Stack.Screen name="MonthlyScore" component={monthlyscorescreen} />
        <Stack.Screen name="ScreenTime" component={screentimescreen} />
        <Stack.Screen name="DetoxActivity" component={detoxactivityscreen} />
        <Stack.Screen name="Settings" component={settingscreen} />
        <Stack.Screen name="UsageStats" component={settingscreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
