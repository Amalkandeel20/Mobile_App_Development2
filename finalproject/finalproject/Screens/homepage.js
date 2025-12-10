import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Alert,
  Vibration,
} from "react-native";
import { Text, Card, TextInput } from "react-native-paper";
import MyButton from "../components/MyButton.js";
import { scanUrl } from "../data/urlScanClient";
import { useScanHistory } from "../store/scanStore";

export default function HomePage({ navigation }) {
  const [url, setURL] = useState("");
  const [loading, setLoading] = useState(false);
  const { addScan } = useScanHistory();

  const checkUrl = async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      Alert.alert("Error", "Please enter a URL first");
      return;
    }

    try {
      setLoading(true);
      console.log("Checking URL:", trimmed);

      const result = await scanUrl(trimmed);
      console.log("scanUrl result:", result);

      if (!result.ok) {
        Alert.alert("Scan failed", result.errorMessage || "Unknown error");
        Vibration.vibrate(100); 
        return;
      }

      // Save successful scan in history
      addScan({
        url: trimmed,
        result,
        timestamp: Date.now(),
      });

      // Stronger vibration if unsafe, small if safe
      const bad = result.unsafe || result.malware || result.phishing;
      Vibration.vibrate(bad ? 400 : 120);

      // Navigate to Result screen
      navigation.navigate("Result", {
        url: trimmed,
        result,
      });
    } catch (error) {
      console.error("Unexpected error in checkUrl:", error);
      Alert.alert("Error", error.message || "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <Card style={styles.card} mode="elevated">
        <Card.Title
          title="URL Safety Scanner"
          subtitle="Check if a link is safe or suspicious."
        />
        <Card.Content>
          <TextInput
            mode="outlined"
            label="URL to scan"
            placeholder="https://example.com"
            value={url}
            onChangeText={setURL}
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />

          <MyButton
            title={loading ? "Scanning..." : "Scan URL"}
            onPress={loading ? undefined : checkUrl}
            disabled={loading}
            color="#7B3AED"
          />
          <MyButton
            title="View History"
            onPress={() => navigation.navigate("History")}
            color="#4338CA"
          />
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
    backgroundColor: "#F3F4F6",
  },
  card: {
    borderRadius: 16,
  },
  input: {
    marginBottom: 12,
  },
});
