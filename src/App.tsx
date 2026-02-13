import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PokemonProvider } from './context/PokemonContext';
import { ThemeProvider } from './context/ThemeContext';

import WelcomeScreen from './screens/WelcomeScreen';
import SwipeScreen from './screens/SwipeScreen';
import LikedScreen from './screens/LikedScreen';

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

// Main App Component
// Wraps the app with necessary providers:
// 1. GestureHandlerRootView: For swipe gestures
// 2. QueryClientProvider: For API caching (React Query)
// 3. PokemonProvider: For global pokemon state
// 4. ThemeProvider: For Light/Dark mode
// 5. SafeAreaProvider: For notch/status bar handling
// 6. NavigationContainer: For screen routing
const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <PokemonProvider>
          <ThemeProvider>
            <SafeAreaProvider>
              <NavigationContainer>
                <Stack.Navigator
                  initialRouteName="Welcome"
                  screenOptions={{ headerShown: false }}
                >
                  <Stack.Screen name="Welcome" component={WelcomeScreen} />
                  <Stack.Screen name="Swipe" component={SwipeScreen} />
                  <Stack.Screen name="Liked" component={LikedScreen} />
                </Stack.Navigator>
              </NavigationContainer>
            </SafeAreaProvider>
          </ThemeProvider>
        </PokemonProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

export default App;
