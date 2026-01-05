import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { Card } from '../components/Card';
import { meditations } from '../data/meditations';

export default function MeditationScreen({ navigation }) {
    const [sound, setSound] = useState();
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrackId, setCurrentTrackId] = useState(null);

    const audioFiles = {
        '1': require('../assets/audio/meditation1.mp3'),
        '2': require('../assets/audio/meditation2.mp3'),
        '3': require('../assets/audio/meditation3.mp3'),
    };

    async function playSound(meditation) {
        try {
            if (sound) {
                await sound.unloadAsync();
                setSound(null);
                setIsPlaying(false);
            }

            if (currentTrackId === meditation.id && isPlaying) {
                setCurrentTrackId(null);
                return;
            }

            console.log('Loading Sound');
            const source = audioFiles[meditation.id];

            if (!source) {
                Alert.alert("Error", "File audio tidak ditemukan untuk opsi ini.");
                return;
            }

            const { sound: newSound } = await Audio.Sound.createAsync(source);

            setSound(newSound);
            setIsPlaying(true);
            setCurrentTrackId(meditation.id);
            await newSound.playAsync();

            // Setup status update if needed (e.g. for playback finish)
            newSound.setOnPlaybackStatusUpdate((status) => {
                if (status.didJustFinish) {
                    setIsPlaying(false);
                    setCurrentTrackId(null);
                    newSound.unloadAsync();
                    setSound(null);
                }
            });

        } catch (error) {
            console.log('Error playing sound', error);
            Alert.alert("Error", "Gagal memutar audio. Pastikan file ada dan format didukung.");
        }
    }

    useEffect(() => {
        return sound
            ? () => {
                console.log('Unloading Sound');
                sound.unloadAsync();
            }
            : undefined;
    }, [sound]);

    const renderItem = ({ item }) => {
        const isActive = currentTrackId === item.id;
        return (
            <Card style={[styles.card, isActive && styles.activeCard]}>
                <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardDuration}>{item.duration}</Text>
                    <Text style={styles.cardDesc}>{item.description}</Text>
                </View>
                <TouchableOpacity
                    style={styles.playButton}
                    onPress={() => playSound(item)}
                >
                    <Ionicons
                        name={isActive && isPlaying ? "pause-circle" : "play-circle"}
                        size={48}
                        color={theme.colors.primary}
                    />
                </TouchableOpacity>
            </Card>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>Meditasi Terpandu</Text>
                <TouchableOpacity onPress={() => navigation.navigate('MeditationTimer')}>
                    <Ionicons name="timer-outline" size={28} color={theme.colors.primary} />
                </TouchableOpacity>
            </View>
            <FlatList
                data={meditations}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingRight: theme.spacing.m,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        padding: theme.spacing.m,
    },
    listContent: {
        padding: theme.spacing.m,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    activeCard: {
        borderColor: theme.colors.primary,
        borderWidth: 1,
    },
    cardInfo: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.textDark,
    },
    cardDuration: {
        fontSize: 14,
        color: theme.colors.textLight,
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 14,
        color: theme.colors.textDark,
        marginRight: 8,
    },
    playButton: {
        padding: 4,
    },
});
