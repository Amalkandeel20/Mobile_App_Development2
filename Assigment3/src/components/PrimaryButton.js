import React from "react";
import { Button } from "react-native-paper";

export default function PrimaryButton({ title, onPress, disabled }) 
  {
    return (
    <Button
      mode="contained"
      onPress={onPress}
      disabled={disabled}
      style={{ marginTop: 8 }}
    >
    {title}
    </Button>
  );
}
