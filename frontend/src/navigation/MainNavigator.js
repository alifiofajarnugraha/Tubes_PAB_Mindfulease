import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { View, ActivityIndicator } from 'react-native';

// Screens
import HomeScreen from '../screens/HomeScreen';
import MeditationScreen from '../screens/MeditationScreen';
import BreathingScreen from '../screens/BreathingScreen';
import JournalScreen from '../screens/JournalScreen';
import MoodTrackerScreen from '../screens/MoodTrackerScreen';
import JournalEditorScreen from '../screens/JournalEditorScreen';
import JournalDetailScreen from '../screens/JournalDetailScreen';
import MeditationTimerScreen from '../screens/MeditationTimerScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ExploreScreen from '../screens/ExploreScreen';
import ArticleDetailScreen from '../screens/ArticleDetailScreen';
import ChallengeScreen from '../screens/ChallengeScreen';
import EducationScreen from '../screens/EducationScreen';
import VideoPlayerScreen from '../screens/VideoPlayerScreen';
import ArticleListScreen from '../screens/ArticleListScreen';

// Auth Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function BottomTabNavigator() {
    const { theme } = useTheme();
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Eksplorasi') {
                        iconName = focused ? 'compass' : 'compass-outline';
                    } else if (route.name === 'Meditasi') {
                        iconName = focused ? 'musical-notes' : 'musical-notes-outline';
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
                    paddingBottom: 8,
                    backgroundColor: theme.colors.surface, // Background for Dark Mode
                }
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Eksplorasi" component={ExploreScreen} />
            <Tab.Screen name="Meditasi" component={MeditationScreen} />
            <Tab.Screen name="Jurnal" component={JournalScreen} />
        </Tab.Navigator>
    );
}

function AuthStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
        </Stack.Navigator>
    );
}

function AppStack() {
    const { theme } = useTheme();
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: true,
                headerTintColor: theme.colors.primary,
                headerStyle: { backgroundColor: theme.colors.background }, // Header bg
                headerTitleStyle: { color: theme.colors.textDark }, // Header text
                contentStyle: { backgroundColor: theme.colors.background } // Screen bg
            }}
        >
            <Stack.Screen
                name="MainTab"
                component={BottomTabNavigator}
                options={{ headerShown: false }}
            />
            <Stack.Screen name="MoodTracker" component={MoodTrackerScreen} options={{ title: 'Mood Tracker' }} />
            <Stack.Screen name="JournalEditor" component={JournalEditorScreen} options={{ headerShown: false }} />
            <Stack.Screen name="JournalDetail" component={JournalDetailScreen} options={{ title: 'Detail' }} />
            <Stack.Screen name="MeditationTimer" component={MeditationTimerScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil Saya' }} />
            <Stack.Screen name="Napas" component={BreathingScreen} options={{ title: 'Latihan Pernapasan' }} />
            <Stack.Screen name="ArticleDetail" component={ArticleDetailScreen} options={{ title: 'Artikel' }} />
            <Stack.Screen name="Challenge" component={ChallengeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Education" component={EducationScreen} options={{ headerShown: false }} />
            <Stack.Screen name="VideoPlayer" component={VideoPlayerScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ArticleList" component={ArticleListScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
}

export default function MainNavigator() {
    const { token, isLoading } = useContext(AuthContext);
    const { theme } = useTheme();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <>
            {token ? <AppStack /> : <AuthStack />}
        </>
    );
}
