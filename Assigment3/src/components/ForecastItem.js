import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { Card, Text } from "react-native-paper";
import weatherCodeMap from "../utils/WeatherCodeMap"; 
export default function ForecastItem({ dateTime, tempC, windMs, desc, code }) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.row}>
          <Text variant="titleSmall">{dateTime}</Text>
          <Text variant="titleLarge">{Math.round(tempC)}°C</Text>
        </View>
        <View style={styles.row}>
          <Text variant="bodyMedium">{desc}</Text>
          {code !== undefined && (
            <Image source={weatherCodeMap[code]} style={styles.icon} />
          )}
          <Text variant="bodyMedium">{windMs} m/s</Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, overflow: "hidden", marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  icon: { width: 28, height: 28, resizeMode: "contain" },
});
