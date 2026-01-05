import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../utils/theme';
import { affirmations } from '../data/affirmations';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
    const [dailyAffirmation, setDailyAffirmation] = useState('');
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        // Time-based greeting
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Selamat Pagi');
        else if (hour < 18) setGreeting('Selamat Siang');
        else setGreeting('Selamat Malam');

        // Affirmation logic (changes every 5 minutes)
        const updateAffirmation = () => {
            const randomIndex = Math.floor(Math.random() * affirmations.length);
            setDailyAffirmation(affirmations[randomIndex]);
        };

        // Initial update
        updateAffirmation();

        // Update every 5 minutes (300000ms)
        const intervalId = setInterval(updateAffirmation, 300000);

        return () => clearInterval(intervalId);
    }, []);

    const QuickAccessItem = ({ title, icon, route, color, gradient }) => (
        <TouchableOpacity
            style={styles.quickAccessWrapper}
            onPress={() => navigation.navigate(route)}
            activeOpacity={0.9}
        >
            <View style={[styles.quickAccessItem, { backgroundColor: theme.colors.surface }]}>
                <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
                    <Ionicons name={icon} size={28} color={color} />
                </View>
                <Text style={styles.quickAccessText}>{title}</Text>
                <View style={styles.arrowContainer}>
                    <Ionicons name="arrow-forward" size={16} color={theme.colors.textLight} />
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greetingSub}>{greeting}, Teman</Text>
                        <Text style={styles.greeting}>MindfulEase</Text>
                    </View>
                    <TouchableOpacity style={styles.profileButton}>
                        <Ionicons name="person-outline" size={24} color={theme.colors.textDark} />
                    </TouchableOpacity>
                </View>

                <LinearGradient
                    colors={theme.colors.gradientPrimary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.affirmationCard}
                >
                    <View style={styles.affirmationHeader}>
                        <Ionicons name="sparkles" size={20} color="rgba(255,255,255,0.8)" />
                        <Text style={styles.affirmationLabel}>Afirmasi Saat Ini</Text>
                    </View>
                    <Text style={styles.affirmationText}>"{dailyAffirmation}"</Text>
                </LinearGradient>

                <Text style={styles.sectionTitle}>Mulai Sesi Anda</Text>

                <View style={styles.gridContainer}>
                    <View style={styles.row}>
                        <QuickAccessItem
                            title="Meditasi"
                            icon="musical-notes"
                            route="Meditasi"
                            color={theme.colors.primary}
                        />
                        <QuickAccessItem
                            title="Bernapas"
                            icon="leaf"
                            route="Napas"
                            color={theme.colors.success}
                        />
                    </View>
                    <View style={styles.row}>
                        <QuickAccessItem
                            title="Jurnal"
                            icon="book"
                            route="Jurnal"
                            color={theme.colors.accent}
                        />
                        <QuickAccessItem
                            title="Mood"
                            icon="happy"
                            route="MoodTracker"
                            color={theme.colors.secondary}
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.l,
        paddingTop: theme.spacing.m,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    greetingSub: {
        ...theme.typography.body,
        fontSize: 16,
        color: theme.colors.textLight,
        marginBottom: 4,
    },
    greeting: {
        ...theme.typography.header,
        color: theme.colors.textDark,
    },
    profileButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        ...theme.shadows.small,
    },
    affirmationCard: {
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.xl,
        marginBottom: theme.spacing.xl,
        ...theme.shadows.medium,
    },
    affirmationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    affirmationLabel: {
        ...theme.typography.caption,
        color: 'rgba(255,255,255,0.9)',
        marginLeft: theme.spacing.s,
        fontSize: 13,
        fontWeight: '600',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    affirmationText: {
        ...theme.typography.subheader,
        color: theme.colors.white,
        fontSize: 22,
        lineHeight: 32,
        fontStyle: 'italic',
    },
    sectionTitle: {
        ...theme.typography.subheader,
        fontSize: 18,
        color: theme.colors.textDark,
        marginBottom: theme.spacing.m,
    },
    gridContainer: {
        gap: theme.spacing.m,
    },
    row: {
        flexDirection: 'row',
        gap: theme.spacing.m,
        marginBottom: theme.spacing.m, // Add margin bottom for gap effect
    },
    quickAccessWrapper: {
        flex: 1,
    },
    quickAccessItem: {
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.l,
        height: 140,
        justifyContent: 'space-between',
        ...theme.shadows.small,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quickAccessText: {
        ...theme.typography.body,
        fontWeight: '600', // Use 600 which maps to Poppins-SemiBold if available or medium
        fontSize: 16,
        color: theme.colors.textDark,
        marginTop: theme.spacing.s,
    },
    arrowContainer: {
        position: 'absolute',
        top: theme.spacing.m,
        right: theme.spacing.m,
    },
});
