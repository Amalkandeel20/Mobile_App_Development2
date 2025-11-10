import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import CounterScreen from './CounterScreen'
import DisplayScreen from './DisplayScreen'
import { useEffect } from 'react'
import { initCounterFromStorage } from './useCounter'

const Stack = createNativeStackNavigator()

export default function App() {
  // hydrate once on app start
  useEffect(() => {
    initCounterFromStorage()
  }, [])

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Counter" component={CounterScreen} />
        <Stack.Screen name="Display" component={DisplayScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
