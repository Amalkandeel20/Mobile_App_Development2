import React from 'react'
import { View, Text, ActivityIndicator, Button, StyleSheet } from 'react-native'
import { useCounter } from './useCounter'

export default function DisplayScreen({ navigation }) {
  const { count, hasHydrated } = useCounter()

  if (!hasHydrated) {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
        <Text style={styles.title}>Display</Text>
        <Text style={styles.value}>{count}</Text>
        <Text style={{ marginTop: 8 }}>Loading saved data…</Text>

      </View>
    )

  }

  return (
    <View style={{ padding: 24 }}>
      <Text style={styles.title}>Display</Text>
      <View style={{ height: 8 }} />
      <Text style={styles.title}>count: {count}</Text>
      <Button
        title="Back to Counter"
        onPress={() => navigation.navigate('Counter')} />
    </View>
  )
}
const styles = StyleSheet.create({
  container: { flex: 1, gap: 16, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
  value: { fontSize: 48, fontWeight: '800', textAlign: 'center' }
});
