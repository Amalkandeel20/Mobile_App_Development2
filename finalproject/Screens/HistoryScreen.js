import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import MyButton from "../components/MyButton";
import { useScanHistory } from "../store/scanStore";

export default function HistoryScreen({ navigation }) {
  const { history, loading } = useScanHistory();

  const getStatusColor = (result) => {
    const { unsafe, malware, phishing, riskScore } = result;
    const bad = unsafe || malware || phishing;

    if (bad || riskScore >= 75) return "#DC2626"; // red
    if (riskScore >= 40) return "#F59E0B";        // yellow
    return "#16A34A";                             // green
  };

  const getStatusText = (result) => {
    const { unsafe, malware, phishing, riskScore } = result;
    const bad = unsafe || malware || phishing;

    if (bad || riskScore >= 75) return "Suspicious / Unsafe";
    if (riskScore >= 40) return "Potentially risky";
    return "Looks Safe";
  };

  const renderItem = ({ item }) => {
    const { url, result, timestamp } = item;
    const { malware, phishing, riskScore } = result;

    const date = new Date(timestamp).toLocaleString();
    const color = getStatusColor(result);
    const statusText = getStatusText(result);

    return (
      <View style={styles.card}>
        <View style={styles.headerRow}>
          {/* status dot */}
          <View style={[styles.statusDot, { backgroundColor: color }]} />
          <View style={{ flex: 1 }}>
            <Text style={styles.url} numberOfLines={1}>
              {url}
            </Text>
            <Text style={styles.date}>{date}</Text>
          </View>
        </View>

        <Text style={styles.statusLine}>{statusText}</Text>
        <Text style={styles.line}>Malware: {malware ? "Yes" : "No"}</Text>
        <Text style={styles.line}>Phishing: {phishing ? "Yes" : "No"}</Text>
        <Text style={styles.line}>Risk score: {riskScore}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan History</Text>

      {loading ? (
        <Text style={styles.empty}>Loading history…</Text>
      ) : history.length === 0 ? (
        <Text style={styles.empty}>No scans yet.</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(_, index) => String(index)}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}

      <MyButton
        title="Back to Home"
        onPress={() => navigation.navigate("Home")}
        color="#7B3AED"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  empty: {
    textAlign: "center",
    marginVertical: 16,
    fontSize: 16,
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    backgroundColor: "#f9f9ff",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  url: {
    fontWeight: "600",
  },
  date: {
    fontSize: 12,
    color: "#555",
  },
  statusLine: {
    fontSize: 14,
    marginBottom: 4,
    fontWeight: "500",
  },
  line: {
    fontSize: 14,
  },
});
