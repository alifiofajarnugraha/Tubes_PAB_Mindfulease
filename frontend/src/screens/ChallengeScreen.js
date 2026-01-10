import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { LinearGradient } from 'expo-linear-gradient';

export default function ChallengeScreen({ navigation }) {
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const [isActive, setIsActive] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft => timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            clearInterval(interval);
            setIsActive(false);
            setIsCompleted(true);
            Vibration.vibrate();
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    if (isCompleted) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.completedContainer}>
                    <Ionicons name="checkmark-circle" size={100} color={theme.colors.success} />
                    <Text style={styles.completedTitle}>Tantangan Selesai!</Text>
                    <Text style={styles.completedDesc}>Selamat! Anda telah menyelesaikan tantangan fokus hari ini.</Text>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>Kembali ke Eksplorasi</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <LinearGradient
                colors={[theme.colors.primary, theme.colors.background]}
                style={styles.gradient}
            />

            <TouchableOpacity style={styles.backButtonTop} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color={theme.colors.textDark} />
            </TouchableOpacity>

            <View style={styles.content}>
                <Text style={styles.title}>Tantangan Fokus Harian</Text>
                <Text style={styles.subtitle}>
                    Luangkan waktu 5 menit untuk duduk diam, fokus pada napas, dan menjernihkan pikiran Anda.
                </Text>

                <View style={styles.timerContainer}>
                    <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                </View>

                <TouchableOpacity style={styles.actionButton} onPress={toggleTimer}>
                    <Ionicons name={isActive ? "pause" : "play"} size={32} color={theme.colors.primary} />
                </TouchableOpacity>

                <Text style={styles.instruction}>
                    {isActive ? "Tarik napas dalam-dalam... Hembuskan..." : "Tekan tombol play untuk memulai."}
                </Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: 300,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        padding: theme.spacing.xl,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.textDark, // Changed to dark for better contrast if gradient is light, or white if gradient is dark. Assuming primary is light blue.
        marginBottom: theme.spacing.m,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textDark,
        textAlign: 'center',
        marginBottom: 60,
        lineHeight: 24,
    },
    timerContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 8,
        borderColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        marginBottom: 40,
        ...theme.shadows.medium,
    },
    timerText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: theme.colors.textDark,
    },
    actionButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
        ...theme.shadows.medium,
    },
    instruction: {
        fontSize: 16,
        color: theme.colors.textLight,
        marginTop: theme.spacing.m,
    },
    completedContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.xl,
    },
    completedTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginTop: theme.spacing.l,
        marginBottom: theme.spacing.m,
    },
    completedDesc: {
        fontSize: 16,
        color: theme.colors.textLight,
        textAlign: 'center',
        marginBottom: 40,
    },
    backButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 30,
    },
    backButtonText: {
        color: theme.colors.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    backButtonTop: {
        position: 'absolute',
        top: 50, // Adjusted for SafeAreaView inside container, might be better relative to safe area
        left: 20,
        zIndex: 10,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
});
