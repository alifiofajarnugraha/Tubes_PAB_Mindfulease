import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Vibration, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function MeditationTimerScreen({ route, navigation }) {
    const { theme } = useTheme();
    const { mode } = route.params || { mode: 'meditation' };

    // Config based on mode
    const isFocus = mode === 'focus';
    const title = isFocus ? "Waktu Fokus" : "Timer Meditasi";
    const availableDurations = isFocus ? [25, 45, 60] : [5, 10, 15];
    const iconName = isFocus ? "hourglass" : "musical-notes";

    const [selectedDuration, setSelectedDuration] = useState(null); // in minutes
    const [timeLeft, setTimeLeft] = useState(0); // in seconds
    const [isActive, setIsActive] = useState(false);
    const [sound, setSound] = useState(null);

    async function playBell() {
        try {
            // Using logic to load distinct sounds if available, or vibrate
            Vibration.vibrate();
            // Placeholder for sound logic (can refer to BreathingScreen implementation for remote URI if local missing)
        } catch (e) {
            console.log("Error logic", e);
        }
    }

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isActive) {
            setIsActive(false);
            playBell();
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const startTimer = (minutes) => {
        setTimeLeft(minutes * 60);
        setIsActive(true);
        setSelectedDuration(minutes);
    };

    const stopTimer = () => {
        setIsActive(false);
        setTimeLeft(0);
        setSelectedDuration(null);
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.textDark} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.colors.textDark }]}>{title}</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.contentContainer}>
                {!isActive ? (
                    <View style={styles.selectionContainer}>
                        <View style={[styles.iconContainer, { backgroundColor: theme.colors.surface }]}>
                            <Ionicons name={iconName} size={60} color={theme.colors.primary} />
                        </View>
                        <Text style={[styles.subtitle, { color: theme.colors.textLight }]}>Pilih Durasi (Menit)</Text>

                        <View style={styles.optionsGrid}>
                            {availableDurations.map((d) => (
                                <TouchableOpacity
                                    key={d}
                                    style={[styles.optionBtn, { backgroundColor: theme.colors.primary }]}
                                    onPress={() => startTimer(d)}
                                >
                                    <Text style={styles.optionText}>{d}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ) : (
                    <View style={styles.timerContainer}>
                        <View style={[styles.iconContainer, { backgroundColor: theme.colors.surface, marginBottom: 40 }]}>
                            <Ionicons name={iconName} size={40} color={theme.colors.primary} />
                        </View>
                        <Text style={[styles.timeDisplay, { color: theme.colors.primary }]}>{formatTime(timeLeft)}</Text>

                        <TouchableOpacity
                            style={[styles.stopButton, { borderColor: theme.colors.error }]}
                            onPress={stopTimer}
                        >
                            <Text style={[styles.stopText, { color: theme.colors.error }]}>Batalkan</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    selectionContainer: {
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 32,
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 24,
    },
    optionsGrid: {
        flexDirection: 'row',
        gap: 16,
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    optionBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    optionText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
    },
    timerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    timeDisplay: {
        fontSize: 80,
        fontWeight: 'bold',
        marginBottom: 60,
    },
    stopButton: {
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 24,
        borderWidth: 2,
    },
    stopText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});
