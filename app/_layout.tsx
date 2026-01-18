import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import DifficultyScreen from '../screens/DifficultyScreen';
import GameScreen from '../screens/GameScreen';
import StatsScreen from '../screens/StatsScreen';
import ResultScreen from '../screens/ResultScreen';

import "../global.css"

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function GameStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        statusBarTranslucent: false,
        headerTransparent: false,
        headerStyle: { backgroundColor: '#f8fafc' },
      }}
    >
      <Stack.Screen 
        name="Difficulty" 
        component={DifficultyScreen} 
        options={{ title: 'Вибір складності', headerShown: false }}
      />
      <Stack.Screen 
        name="Game" 
        component={GameScreen} 
        options={{ title: 'Гра' }}
      />
      <Stack.Screen 
        name="Result" 
        component={ResultScreen} 
        options={{ title: 'Результат', headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" translucent={false} backgroundColor="#f8fafc" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'help-circle';

            if (route.name === 'GameTab') {
              iconName = focused ? 'game-controller' : 'game-controller-outline';
            } else if (route.name === 'Stats') {
              iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen 
          name="GameTab" 
          component={GameStack} 
          options={{ title: 'Гра' }}
        />
        <Tab.Screen 
          name="Stats" 
          component={StatsScreen} 
          options={{ title: 'Статистика', headerShown: false }}
        />
      </Tab.Navigator>
    </SafeAreaProvider>
  );
}
