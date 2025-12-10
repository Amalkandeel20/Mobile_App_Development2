import React, { createContext, useContext, useEffect, useState } from "react";
import { Platform } from "react-native";

const ScanHistoryContext = createContext(null);
const STORAGE_KEY = "scanHistory";

// Only require AsyncStorage on native platforms
let AsyncStorage = null;
if (Platform.OS !== "web") {
  try {
    AsyncStorage =
      require("@react-native-async-storage/async-storage").default;
  } catch (e) {
    console.warn("AsyncStorage not available:", e);
  }
}

// Native: use AsyncStorage
async function loadHistoryNative() {
  if (!AsyncStorage) return [];
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.warn("Failed to load history (native)", e);
    return [];
  }
}

async function saveHistoryNative(history) {
  if (!AsyncStorage) return;
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (e) {
    console.warn("Failed to save history (native)", e);
  }
}

// Web: use localStorage
function loadHistoryWeb() {
  try {
    if (typeof window === "undefined") return [];
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.warn("Failed to load history (web)", e);
    return [];
  }
}

function saveHistoryWeb(history) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (e) {
    console.warn("Failed to save history (web)", e);
  }
}

export function ScanHistoryProvider({ children }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load once at startup
  useEffect(() => {
    (async () => {
      if (Platform.OS === "web") {
        const loaded = loadHistoryWeb();
        setHistory(loaded);
        setLoading(false);
      } else {
        const loaded = await loadHistoryNative();
        setHistory(loaded);
        setLoading(false);
      }
    })();
  }, []);

  // Save whenever history changes
  useEffect(() => {
    if (loading) return;
    if (Platform.OS === "web") {
      saveHistoryWeb(history);
    } else {
      saveHistoryNative(history);
    }
  }, [history, loading]);

  const addScan = (entry) => {
    setHistory((prev) => {
      const updated = [entry, ...prev].slice(0, 50);
      return updated;
    });
  };

  return (
    <ScanHistoryContext.Provider value={{ history, addScan, loading }}>
      {children}
    </ScanHistoryContext.Provider>
  );
}

export function useScanHistory() {
  const ctx = useContext(ScanHistoryContext);
  if (!ctx) {
    throw new Error("useScanHistory must be used inside ScanHistoryProvider");
  }
  return ctx;
}
