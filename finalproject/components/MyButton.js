import React from "react";
import { Button } from "react-native-paper";

export default function MyButton({ title, onPress, color, style, ...rest }) {
  return (
    <Button
      mode="contained"
      onPress={onPress}
      style={[{ marginVertical: 6, borderRadius: 10 }, style]}
      buttonColor={color}
      {...rest}
    >
      {title}
    </Button>
  );
}
