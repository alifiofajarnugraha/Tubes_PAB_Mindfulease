import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';
import { Audio } from 'expo-av';

export default function BreathingScreen() {
    const [isActive, setIsActive] = useState(false);
    const [instruction, setInstruction] = useState("Siap?");

    // Use standard Animated API
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const [sound, setSound] = useState(null);

    async function playSound(fileType) {
        try {
            // Unload previous sound if exists
            if (sound) {
                await sound.unloadAsync();
            }

            let source;
            if (fileType === 'in') {
                source = require('../assets/audio/breath_in.mp3');
            } else if (fileType === 'out') {
                source = require('../assets/audio/breath_out.mp3');
            } else {
                return;
            }

            const { sound: newSound } = await Audio.Sound.createAsync(source);
            setSound(newSound);
            await newSound.playAsync();

            newSound.setOnPlaybackStatusUpdate(async (status) => {
                if (status.didJustFinish) {
                    await newSound.unloadAsync();
                }
            });

        } catch (error) {
            // Silently fail or log if files are missing, as user might not have them yet
            console.log('Audio file missing or error:', error);
        }
    }

    // Unload sound when unmounting
    useEffect(() => {
        return sound
            ? () => {
                sound.unloadAsync();
            }
            : undefined;
    }, [sound]);

    useEffect(() => {
        let interval;
        if (isActive) {
            // Initial Start: Tarik Napas
            setInstruction("Tarik Napas...");
            playSound('in'); // Initial sound

            // Animation Loop
            const runAnimation = () => {
                Animated.sequence([
                    // Inhale (4s)
                    Animated.timing(scaleAnim, {
                        toValue: 1.5,
                        duration: 4000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    // Hold (4s)
                    Animated.delay(4000),
                    // Exhale (4s) - return to initial
                    Animated.timing(scaleAnim, {
                        toValue: 1,
                        duration: 4000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    })
                ]).start((event) => {
                    if (event.finished && isActive) {
                        runAnimation(); // Loop
                    }
                });
            };

            runAnimation();

            // Text Logic loop
            let counter = 0;
            const phases = ["Tarik Napas...", "Tahan...", "Buang Napas..."];

            interval = setInterval(() => {
                counter++;
                const currentPhase = counter % 3;
                setInstruction(phases[currentPhase]);

                // Play sound based on phase
                if (currentPhase === 0) playSound('in');
                else if (currentPhase === 2) playSound('out');

            }, 4000);

        } else {
            // Stop
            scaleAnim.stopAnimation();
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true
            }).start();

            setInstruction("Siap?");
            clearInterval(interval);
            if (sound) {
                sound.unloadAsync();
                setSound(null);
            }
        }

        return () => {
            clearInterval(interval);
            scaleAnim.stopAnimation();
        };
    }, [isActive]);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Latihan Pernapasan</Text>

            <View style={styles.circleContainer}>
                <Animated.View style={[
                    styles.circle,
                    { transform: [{ scale: scaleAnim }] }
                ]}>
                    <View style={styles.innerCircle} />
                </Animated.View>
                <Text style={styles.instructionText}>{instruction}</Text>
            </View>

            <Button
                title={isActive ? "Berhenti" : "Mulai"}
                onPress={() => setIsActive(!isActive)}
                variant={isActive ? "secondary" : "primary"}
                style={styles.button}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: theme.spacing.xl,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.textDark,
    },
    circleContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 300,
    },
    circle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: theme.colors.secondary + '40', // 40 hex for opacity
        alignItems: 'center',
        justifyContent: 'center',
    },
    innerCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: theme.colors.primary,
        opacity: 0.8,
    },
    instructionText: {
        position: 'absolute',
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        textAlign: 'center',
        width: '100%',
    },
    button: {
        width: 200,
    }
});
