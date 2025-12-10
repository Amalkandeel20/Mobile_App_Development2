import { AccessibilityInfo, Appearance } from "react-native";

// Polyfill for old functions used by react-native-paper
if (AccessibilityInfo && typeof AccessibilityInfo.removeEventListener !== "function") {
  console.log("Polyfill: AccessibilityInfo.removeEventListener");
  AccessibilityInfo.removeEventListener = () => {};
}

if (Appearance && typeof Appearance.removeChangeListener !== "function") {
  console.log("Polyfill: Appearance.removeChangeListener");
  Appearance.removeChangeListener = () => {};
}
