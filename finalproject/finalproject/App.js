// App.js
import "./polyfills"; 

import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";

import HomePage from "./Screens/homepage";
import ResultScreen from "./Screens/ResultScreen";
import HistoryScreen from "./Screens/HistoryScreen";
import { ScanHistoryProvider } from "./store/scanStore";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <ScanHistoryProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomePage} />
            <Stack.Screen name="Result" component={ResultScreen} />
            <Stack.Screen name="History" component={HistoryScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ScanHistoryProvider>
    </PaperProvider>
  );
}
