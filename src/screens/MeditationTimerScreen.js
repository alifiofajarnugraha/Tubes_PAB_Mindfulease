import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';

export default function MeditationTimerScreen() {
    const [selectedDuration, setSelectedDuration] = useState(null); // in minutes
    const [timeLeft, setTimeLeft] = useState(0); // in seconds
    const [isActive, setIsActive] = useState(false);

    const durations = [5, 10, 15];

    async function playBell() {
        try {
            const { sound } = await Audio.Sound.createAsync(
                require('../assets/audio/bell.mp3')
            );
            await sound.playAsync();

            // Clean up sound after it finishes
            sound.setOnPlaybackStatusUpdate(async (status) => {
                if (status.didJustFinish) {
                    await sound.unloadAsync();
                }
            });

            console.log("Playing Bell");
            Vibration.vibrate();
        } catch (e) {
            console.log("Error playing bell", e);
        }
    }

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0 && isActive) {
            // Timer finished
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
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Timer Meditasi</Text>

            {!isActive ? (
                <View style={styles.selectionContainer}>
                    <Text style={styles.subtitle}>Pilih Durasi</Text>
                    <View style={styles.options}>
                        {durations.map((d) => (
                            <Button
                                key={d}
                                title={`${d} Menit`}
                                onPress={() => startTimer(d)}
                                style={styles.optionBtn}
                                variant="secondary"
                            />
                        ))}
                    </View>
                </View>
            ) : (
                <View style={styles.timerContainer}>
                    <Text style={styles.timeDisplay}>{formatTime(timeLeft)}</Text>
                    <Button title="Berhenti" onPress={stopTimer} variant="secondary" />
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        padding: theme.spacing.xl,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginBottom: theme.spacing.xl,
    },
    selectionContainer: {
        width: '100%',
        alignItems: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.l,
    },
    options: {
        width: '100%',
        alignItems: 'center',
    },
    optionBtn: {
        marginVertical: theme.spacing.s,
        width: 200,
    },
    timerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    timeDisplay: {
        fontSize: 60,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: theme.spacing.xl,
    },
});
