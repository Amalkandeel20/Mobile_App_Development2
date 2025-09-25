import React from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Button } from "react-native-paper";
export default function CityInput({ value, onChangeText, onClear, onSubmit }) {
  return (
    <View style={styles.row}>
      <TextInput
        mode="outlined"
        style={styles.input}
        placeholder="Type a city…"
        value={value}
        onChangeText={onChangeText}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
      <Button mode="outlined" onPress={onClear}>
        Clear
      </Button>
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  input: { flex: 1 },
});

