import React from 'react';
import { View, Text, ActivityIndicator, Button, StyleSheet } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useCounter } from './useCounter'
export default function CounterScreen() {
  const navigation = useNavigation()
  const { count, increase, decrease, resetPersisted, resetMemoryOnly, hasHydrated } = useCounter()

  const openDisplayScreen = () => navigation.navigate('Display')

  if (!hasHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Loading saved data…</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter</Text>
      <Text style={styles.value}>{count}</Text>

      <View style={styles.row}>
        <Button title="-" onPress={decrease} />
        <Button title="+ " onPress={increase} />
      </View>

      <Button
        title="Go to Display Screen"
        onPress={() => navigation.navigate('Display')}
      />
      <Button title="Reset (memory only)" onPress={resetMemoryOnly} />
      <Button title="Reset (persisted)" onPress={resetPersisted} />
    </View>
  )
}
const styles = StyleSheet.create({
  container: { flex: 1, gap: 16, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
  value: { fontSize: 48, fontWeight: '800', textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
});
