import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import MyButton from "../components/MyButton";

export default function ResultScreen({ route, navigation }) {
  const { url, result } = route.params || {};
  if (!result) {
    return (
      <View style={styles.center}>
        <Text variant="headlineSmall">No Result</Text>
        <Text>There is no scan result to show.</Text>
        <MyButton
          title="Back to Home"
          onPress={() => navigation.goBack()}
          color="#7B3AED"
        />
      </View>
    );
  }

  const { unsafe, malware, phishing, riskScore } = result;
  const bad = unsafe || malware || phishing;
  const status = bad ? "Suspicious / Unsafe" : "Looks Safe";
  const statusColor = bad ? "#DC2626" : "#16A34A";

  return (
    <View style={styles.root}>
      <Card style={styles.card} mode="elevated">
        <Card.Title title="Scan Result" />
        <Card.Content>
          <Text style={styles.label}>URL</Text>
          <Text style={styles.url}>{url}</Text>

          <View style={[styles.statusBox, { borderColor: statusColor }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>
              {status}
            </Text>
          </View>

          <Text style={styles.line}>Unsafe: {unsafe ? "Yes" : "No"}</Text>
          <Text style={styles.line}>Malware: {malware ? "Yes" : "No"}</Text>
          <Text style={styles.line}>Phishing: {phishing ? "Yes" : "No"}</Text>
          <Text style={styles.line}>Risk score: {riskScore}</Text>
        </Card.Content>
      </Card>

      <MyButton
        title="Back to Home"
        onPress={() => navigation.navigate("Home")}
        color="#7B3AED"
        style={{ marginTop: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 32,
    backgroundColor: "#F3F4F6",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    borderRadius: 16,
  },
  label: {
    fontWeight: "600",
    marginTop: 4,
  },
  url: {
    marginBottom: 8,
  },
  statusBox: {
    marginVertical: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderRadius: 12,
  },
  statusText: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 18,
  },
  line: {
    fontSize: 14,
    marginBottom: 4,
  },
});
