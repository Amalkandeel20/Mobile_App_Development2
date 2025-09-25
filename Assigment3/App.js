import "react-native-gesture-handler"; 
import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import { Provider as PaperProvider, DefaultTheme } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import AppTabs from "./src/navigation/AppTabs"; 

export default function App() {
  return (
    <PaperProvider theme={DefaultTheme}>
      <NavigationContainer>
        <SafeAreaView style={{ flex: 1, backgroundColor: DefaultTheme.colors.background }}>
          <StatusBar barStyle="dark-content" backgroundColor={DefaultTheme.colors.background} />
          <AppTabs />
        </SafeAreaView>
      </NavigationContainer>
    </PaperProvider>
  );
}
