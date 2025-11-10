import React from 'react'
import { View, Text, ActivityIndicator, Button, StyleSheet } from 'react-native'
import { useCounter } from './useCounter'

export default function DisplayScreen({ navigation }) {
  const { count } = useCounter()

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
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
});
