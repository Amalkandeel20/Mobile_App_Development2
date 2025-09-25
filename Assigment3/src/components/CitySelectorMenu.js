import React, { useState } from "react";
import { View } from "react-native";
import { Menu, Button } from "react-native-paper";

export default function CitySelectorMenu({ cities, value, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <View>
      <Menu
        visible={open}
        onDismiss={() => setOpen(false)}
        anchor={<Button mode="outlined" onPress={() => setOpen(true)}>{value || "Select city"}</Button>}
      >
        {cities.map((c) => (
          <Menu.Item key={c} onPress={() => { onSelect(c); setOpen(false); }} title={c} />
        ))}
      </Menu>
    </View>
  );
}
