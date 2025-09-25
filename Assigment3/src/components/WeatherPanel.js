import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { Card, Text, ActivityIndicator } from "react-native-paper";
import weatherCodeMap from "../utils/WeatherCodeMap";

export default function WeatherPanel({
  loading,
  city,
  temperature,
  windKmh,
  code,
}) {
  if (loading) {
    return (
      <Card style={styles.card}>
        <Card.Content style={styles.center}>
          <ActivityIndicator animating size="large" />
          <Text style={styles.loading}>Loading…</Text>
        </Card.Content>
      </Card>
    );
  }

const mapped = weatherCodeMap[code];
  const isImage = typeof mapped !== "string"; 
  const conditionOrIcon = mapped ?? null;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.city}>
          {city}
        </Text>

        <View style={styles.row}>
          <Text variant="displaySmall" style={styles.temp}>
            {Math.round(temperature)}°C
          </Text>

          {isImage && conditionOrIcon ? (
            <Image source={conditionOrIcon} style={styles.icon} />
          ) : (
            <Text style={styles.condition}>{conditionOrIcon ?? "—"}</Text>
          )}
        </View>

        <View style={styles.row}>
          <Text variant="bodyMedium">Wind</Text>
          <Text variant="bodyMedium" style={styles.bold}>
            {Math.round(windKmh)} km/h
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, marginTop: 8 },
  center: { alignItems: "center", paddingVertical: 16 },
  loading: { marginTop: 8 },
  city: { opacity: 0.8, marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  temp: { fontWeight: "800" },
  icon: { width: 48, height: 48, resizeMode: "contain" },
  condition: { fontSize: 18, fontWeight: "500", opacity: 0.85 },
  bold: { fontWeight: "700" },
});
