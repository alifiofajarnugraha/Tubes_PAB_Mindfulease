import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing, TouchableOpacity, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme as staticTheme } from '../utils/theme';
import { Audio } from 'expo-av';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

// Remote Audio URIs (Placeholders - reliable short sounds)
const AUDIO_IN = 'https://assets.mixkit.co/active_storage/sfx/2517/2517-preview.mp3'; // Deep breath or similar styling
const AUDIO_OUT = 'https://assets.mixkit.co/active_storage/sfx/2518/2518-preview.mp3'; // Exhale

export default function BreathingScreen({ navigation }) {
    const { theme } = useTheme();
    const [isActive, setIsActive] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [instruction, setInstruction] = useState("Siap?");
    const [timeLeft, setTimeLeft] = useState(60); // 1 minute session

    const scaleAnim = useRef(new Animated.Value(1)).current;

    // Audio ref to prevent cleanup issues
    const soundRef = useRef(null);

    // Audio Playback
    async function playSound(type) {
        try {
            if (soundRef.current) {
                await soundRef.current.unloadAsync();
            }

            const source = { uri: type === 'in' ? AUDIO_IN : AUDIO_OUT };
            const { sound } = await Audio.Sound.createAsync(
                source,
                { shouldPlay: true }
            );
            soundRef.current = sound;

            sound.setOnPlaybackStatusUpdate(async (status) => {
                if (status.didJustFinish) {
                    // Optional: loop or stop
                }
            });
        } catch (error) {
            console.warn("Audio Error:", error);
        }
    }

    // Cleanup Audio
    useEffect(() => {
        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync();
            }
        };
    }, []);

    // Timer Interval
    useEffect(() => {
        let interval = null;
        if (isActive && !isPaused && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleDone();
        }
        return () => clearInterval(interval);
    }, [isActive, isPaused, timeLeft]);

    // Animation & Cycle Logic
    useEffect(() => {
        let breathInterval;
        let cycleTimeout;

        const startCycle = () => {
            // Start Breathing In
            setInstruction("Tarik Napas...");
            playSound('in');

            Animated.timing(scaleAnim, {
                toValue: 1.5,
                duration: 4000,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
            }).start();

            // After 4s, Switch to Out
            cycleTimeout = setTimeout(() => {
                if (!isActive || isPaused) return;

                setInstruction("Hembuskan...");
                playSound('out');

                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 4000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }).start();

            }, 4000);
        };

        if (isActive && !isPaused) {
            startCycle(); // Initial run
            breathInterval = setInterval(startCycle, 8000); // Repeat every 8s
        } else {
            // Paused or Stopped
            clearInterval(breathInterval);
            clearTimeout(cycleTimeout);
            scaleAnim.stopAnimation();

            if (!isActive) {
                scaleAnim.setValue(1);
                setInstruction("Siap?");
            } else {
                setInstruction("Jeda");
            }
        }

        return () => {
            clearInterval(breathInterval);
            clearTimeout(cycleTimeout);
        };
    }, [isActive, isPaused, scaleAnim]);


    const handleStart = () => {
        setIsActive(true);
        setIsPaused(false);
    };

    const handlePause = () => {
        setIsPaused(!isPaused);
    };

    const handleReset = () => {
        setIsActive(false);
        setIsPaused(false);
        setTimeLeft(60);
        setInstruction("Tekan Mulai");
        scaleAnim.setValue(1);
    };

    const handleDone = () => {
        handleReset();
        navigation.goBack();
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: theme.colors.textDark }]}>Latihan Pernapasan</Text>
                <TouchableOpacity style={styles.menuButton}>
                    <Ionicons name="ellipsis-horizontal" size={24} color={theme.colors.textDark} />
                </TouchableOpacity>
            </View>

            {/* Central Visual */}
            <View style={styles.visualContainer}>
                {/* Outer Ring */}
                <Animated.View style={[
                    styles.ring,
                    {
                        borderColor: theme.colors.primary,
                        transform: [{ scale: scaleAnim }],
                        opacity: scaleAnim.interpolate({ inputRange: [1, 1.5], outputRange: [0.3, 0.1] }),
                        width: 300, height: 300, borderRadius: 150, borderWidth: 60
                    }
                ]} />

                {/* Middle Ring */}
                <Animated.View style={[
                    styles.ring,
                    {
                        borderColor: theme.colors.primary,
                        transform: [{ scale: scaleAnim }],
                        width: 260, height: 260, borderRadius: 130, borderWidth: 2
                    }
                ]} />

                {/* Inner Static */}
                <View style={[styles.innerCircle, { borderColor: theme.colors.textLight + '40', backgroundColor: theme.colors.surface }]}>
                    {/* Nose Icon */}
                    <Image
                        source={{ uri: 'https://img.icons8.com/ios/100/000000/nose.png' }}
                        style={{ width: 100, height: 100, tintColor: theme.colors.textLight, opacity: 0.8 }}
                    />

                    <View style={styles.arrowContainer}>
                        {instruction.includes("Tarik") && (
                            <Ionicons name="caret-up" size={24} color={theme.colors.primary} />
                        )}
                        {instruction.includes("Hembus") && (
                            <Ionicons name="caret-down" size={24} color={theme.colors.primary} />
                        )}
                    </View>
                </View>
            </View>

            {/* Instruction Text & Timer */}
            <View style={styles.infoContainer}>
                <Text style={[styles.instruction, { color: theme.colors.primary }]}>{instruction}</Text>
                <Text style={[styles.timer, { color: theme.colors.textDark }]}>{formatTime(timeLeft)}</Text>
            </View>

            {/* Controls */}
            <View style={styles.controlsContainer}>
                {!isActive ? (
                    <TouchableOpacity
                        style={[styles.mainButton, { backgroundColor: theme.colors.primary }]}
                        onPress={handleStart}
                    >
                        <Text style={styles.mainButtonText}>Mulai</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.activeControls}>
                        <TouchableOpacity
                            style={[styles.controlButton, { backgroundColor: theme.colors.primary }]}
                            onPress={handlePause}
                        >
                            <Ionicons name={isPaused ? "play" : "pause"} size={24} color="#FFF" />
                            <Text style={styles.controlButtonText}>{isPaused ? "Lanjut" : "Jeda"}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.controlButton, { borderColor: theme.colors.primary, borderWidth: 1, backgroundColor: 'transparent' }]}
                            onPress={handleReset}
                        >
                            <Text style={[styles.controlButtonText, { color: theme.colors.primary }]}>Reset</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
                    <Text style={[styles.doneButtonText, { color: theme.colors.textLight }]}>Selesai</Text>
                </TouchableOpacity>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    menuButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: '#F5F5F5', // Light gray bg for menu
    },
    visualContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -40, // Pull up a bit
    },
    ring: {
        position: 'absolute',
        backgroundColor: 'transparent',
    },
    innerCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        borderWidth: 4,
        alignItems: 'center',
        justifyContent: 'center',
        // backgroundColor: '#FFF', // Make sure this adapts to Dark Mode in logic above or via styles injection or transparency
        // Actually, for Dark Mode: we should use theme.colors.surface if possible.
        // But styles are static here. Let's fix this in JSX.
        zIndex: 10,
    },
    arrowContainer: {
        position: 'absolute',
        bottom: 30, // Adjust based on icon size
    },
    infoContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    instruction: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 8,
        letterSpacing: 1,
    },
    timer: {
        fontSize: 48,
        fontWeight: 'bold',
    },
    controlsContainer: {
        paddingHorizontal: 24,
        paddingBottom: 32,
    },
    mainButton: {
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    mainButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    activeControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 16,
    },
    controlButton: {
        flex: 1,
        height: 56,
        borderRadius: 28,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    controlButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    doneButton: {
        height: 56,
        borderRadius: 28,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    doneButtonText: {
        fontSize: 16,
        fontWeight: '600',
    }
});
