import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { theme as staticTheme } from '../utils/theme';
import { meditations } from '../data/meditations';

const { width } = Dimensions.get('window');

export default function MeditationScreen({ navigation }) {
    const { theme } = useTheme();
    const [sound, setSound] = useState(null);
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

            const source = audioFiles[meditation.id];
            if (!source) {
                Alert.alert("Error", "Audio tidak tersedia.");
                return;
            }

            const { sound: newSound } = await Audio.Sound.createAsync(source);
            setSound(newSound);
            setIsPlaying(true);
            setCurrentTrackId(meditation.id);
            await newSound.playAsync();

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
            Alert.alert("Error", "Gagal memutar.");
        }
    }

    useEffect(() => {
        return sound ? () => sound.unloadAsync() : undefined;
    }, [sound]);

    const renderItem = ({ item }) => {
        const isActive = currentTrackId === item.id;
        return (
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => playSound(item)}
                style={[
                    styles.card,
                    { backgroundColor: theme.colors.surface },
                    isActive && { borderColor: theme.colors.primary, borderWidth: 1 }
                ]}
            >
                <View style={[styles.iconBox, { backgroundColor: isActive ? theme.colors.primary + '20' : theme.colors.background }]}>
                    <Ionicons
                        name="musical-note"
                        size={24}
                        color={isActive ? theme.colors.primary : theme.colors.textLight}
                    />
                </View>
                <View style={styles.cardInfo}>
                    <Text style={[styles.cardTitle, { color: theme.colors.textDark }]}>{item.title}</Text>
                    <Text style={[styles.cardDesc, { color: theme.colors.textLight }]} numberOfLines={1}>
                        {item.description}
                    </Text>
                    <View style={styles.durationRow}>
                        <Ionicons name="time-outline" size={12} color={theme.colors.textLight} />
                        <Text style={[styles.cardDuration, { color: theme.colors.textLight }]}>{item.duration}</Text>
                    </View>
                </View>
                <View style={styles.playBtn}>
                    <Ionicons
                        name={isActive && isPlaying ? "pause-circle" : "play-circle"}
                        size={48}
                        color={theme.colors.primary}
                    />
                </View>
            </TouchableOpacity>
        );
    };

    const HeaderComponent = () => (
        <View style={styles.headerContainer}>
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.textDark} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.textDark }]}>Meditasi Terpadu</Text>
                <TouchableOpacity onPress={() => navigation.navigate('MeditationTimer')} style={styles.timerButton}>
                    <Ionicons name="timer-outline" size={24} color={theme.colors.primary} />
                </TouchableOpacity>
            </View>

            <View style={[styles.banner, { backgroundColor: theme.colors.primary }]}>
                <View style={styles.bannerContent}>
                    <Text style={styles.bannerText}>Relax Your Mind</Text>
                    <Text style={styles.bannerSubText}>Dengarkan panduan suara yang menenangkan.</Text>
                </View>
                <Ionicons name="leaf" size={60} color="rgba(255,255,255,0.3)" style={{ position: 'absolute', right: 20, bottom: -10 }} />
            </View>
            <Text style={[styles.sectionTitle, { color: theme.colors.textDark }]}>Daftar Putar</Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <FlatList
                data={meditations}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={HeaderComponent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    listContent: {
        padding: 24,
    },
    headerContainer: {
        marginBottom: 20,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    timerButton: {
        padding: 8,
    },
    banner: {
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
        overflow: 'hidden',
        height: 120,
        justifyContent: 'center',
    },
    bannerText: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
    bannerSubText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardInfo: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 12,
        marginBottom: 8,
    },
    durationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardDuration: {
        fontSize: 12,
        marginLeft: 4,
    },
    playBtn: {
        marginLeft: 8,
    },
});
