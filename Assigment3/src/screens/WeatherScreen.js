import { useNavigation } from "@react-navigation/native";
import React, { useMemo, useState } from "react";

import {
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  View,
  StyleSheet,
} from "react-native";
import Header from "../components/Header";                 
import CityInput from "../components/CityInput";         
import WeatherPanel from "../components/WeatherPanel";     
import PrimaryButton from "../components/PrimaryButton";   
import CitySelectorMenu from "../components/CitySelectorMenu";
import mockWeather from "../utils/MockWeather";

export default function WeatherScreen() {
  const cities = ["Tampere", "Helsinki", "Oulu"];
  const nav = useNavigation();
  // What the user is typing
  const [inputCity, setInputCity] = useState("Tampere");
  // What the card currently shows
  const [selectedCity, setSelectedCity] = useState("Tampere");


  
  const resolveCityKey = (raw) => {
    const txt = (raw || "").trim().toLowerCase();
    return (
      Object.keys(mockWeather).find((k) => k.toLowerCase() === txt) || "Tampere"
    );
  };

  const data = useMemo(() => {
    const key = resolveCityKey(selectedCity);
    return mockWeather[key];
  }, [selectedCity]);

  const handleUpdate = () => setSelectedCity(inputCity);

  const disableUpdate =
    (inputCity || "").trim().length === 0 ||
    (inputCity || "").trim().toLowerCase() ===
      (selectedCity || "").trim().toLowerCase();

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={[
          styles.container,
          Platform.OS === "android" && StatusBar.currentHeight
            ? { paddingTop: StatusBar.currentHeight }
            : null,
        ]}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >

        <View style={styles.headerRegion}>
          <Header title="Weather Now" />
        </View>
        <View style={styles.contentRegion}>
          <CitySelectorMenu
            cities={cities}
            value={inputCity}
            onSelect={setInputCity}
          />

          <CityInput
            value={inputCity}
            onChangeText={setInputCity}
            onClear={() => setInputCity("")}
            onSubmit={handleUpdate}
          />

          <WeatherPanel
            loading={false}
            city={(selectedCity || "—").trim() || "—"}
            temperature={data.tempC}
            windKmh={data.windKmh}
            code={data.code}
          />

          <PrimaryButton
            title="Update"
            onPress={handleUpdate}
            disabled={disableUpdate}
          />
          <PrimaryButton
            title="Open Forecast"
            onPress={() => {
              nav.navigate("Forecast", { city: selectedCity || "Tampere" });
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 16 },
  headerRegion: { flex: 1, justifyContent: "center" },
  contentRegion: { flex: 3, justifyContent: "flex-start", gap: 12 },
});
