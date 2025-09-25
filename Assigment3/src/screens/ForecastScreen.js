import React, { useMemo } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { useRoute } from "@react-navigation/native";
import Header from "../components/Header";
import ForecastItem from "../components/ForecastItem";
import mockForecast from "../utils/MockForecast";

export default function ForecastScreen() {
  const route = useRoute();
  const city = (route.params?.city || "Tampere").trim();

  const data = useMemo(() => mockForecast[city] ?? [], [city]);

  return (
    <View style={styles.screen}>
      <Header title={`Forecast — ${city}`} />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        renderItem={({ item }) => (
          <ForecastItem
            dateTime={item.dateTime}
            tempC={item.tempC}
            windMs={item.windMs}
            desc={item.desc}
            code={item.code}   
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No forecast.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingVertical: 12 },
  sep: { height: 8 },
  empty: { textAlign: "center", marginTop: 24, opacity: 0.6 },
});
