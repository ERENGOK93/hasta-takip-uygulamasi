import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import HealthScreen from '../screens/HealthScreen';
import LabResultsScreen from '../screens/LabResultsScreen';
import { colors } from '../theme/theme';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

const ICONS = {
  AnaSayfa: { active: 'home', inactive: 'home-outline' },
  Saglik: { active: 'medkit', inactive: 'medkit-outline' },
  Tahliller: { active: 'flask', inactive: 'flask-outline' },
};

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
    </HomeStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            height: 64,
            paddingBottom: 10,
            paddingTop: 6,
            borderTopColor: colors.border,
          },
          tabBarLabelStyle: { fontSize: 11.5, fontWeight: '600' },
          tabBarIcon: ({ focused, color, size }) => {
            const set = ICONS[route.name];
            const iconName = focused ? set.active : set.inactive;
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="AnaSayfa" component={HomeStackNavigator} options={{ title: 'Ana Sayfa' }} />
        <Tab.Screen name="Saglik" component={HealthScreen} options={{ title: 'AÇT & Bakım' }} />
        <Tab.Screen name="Tahliller" component={LabResultsScreen} options={{ title: 'Tahliller' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}