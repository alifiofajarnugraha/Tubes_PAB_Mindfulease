import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';

// Screens
import HomeScreen from '../screens/HomeScreen';
import MeditationScreen from '../screens/MeditationScreen';
import BreathingScreen from '../screens/BreathingScreen';
import JournalScreen from '../screens/JournalScreen';
import MoodTrackerScreen from '../screens/MoodTrackerScreen';
import JournalEditorScreen from '../screens/JournalEditorScreen';
import JournalDetailScreen from '../screens/JournalDetailScreen';
import MeditationTimerScreen from '../screens/MeditationTimerScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BottomTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Meditasi') {
                        iconName = focused ? 'musical-notes' : 'musical-notes-outline';
                    } else if (route.name === 'Napas') {
                        iconName = focused ? 'leaf' : 'leaf-outline';
                    } else if (route.name === 'Jurnal') {
                        iconName = focused ? 'book' : 'book-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
                tabBarStyle: {
                    borderTopWidth: 0,
                    elevation: 5,
                    height: 60,
                    paddingBottom: 8
                }
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Meditasi" component={MeditationScreen} />
            <Tab.Screen name="Napas" component={BreathingScreen} />
            <Tab.Screen name="Jurnal" component={JournalScreen} />
        </Tab.Navigator>
    );
}

export default function MainNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: true, headerTintColor: theme.colors.primary }}>
            <Stack.Screen
                name="MainTab"
                component={BottomTabNavigator}
                options={{ headerShown: false }}
            />
            <Stack.Screen name="MoodTracker" component={MoodTrackerScreen} options={{ title: 'Mood Tracker' }} />
            <Stack.Screen name="JournalEditor" component={JournalEditorScreen} options={{ headerShown: false }} />
            <Stack.Screen name="JournalDetail" component={JournalDetailScreen} options={{ title: 'Detail' }} />
            <Stack.Screen name="MeditationTimer" component={MeditationTimerScreen} options={{ title: 'Timer Meditasi' }} />
        </Stack.Navigator>
    );
}
