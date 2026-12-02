import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ItemsProvider } from './src/ItemsContext';
import ListScreen from './src/screens/ListScreen';
import FormScreen from './src/screens/FormScreen';
import DetailScreen from './src/screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
    <ItemsProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="List" component={ListScreen} options={{ title: 'PocketPantry' }} />
          <Stack.Screen
            name="Form"
            component={FormScreen}
            options={({ route }) => ({ title: route.params?.id ? 'Edit item' : 'Add item' })}
          />
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Details' }} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </ItemsProvider>
    </SafeAreaProvider>
  );
}
