import React, { useState, useCallback } from "react";
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, Share, Dimensions } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { theme } from '../utils/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const VIDEO_HEIGHT = width * 0.5625; // 16:9 Aspect Ratio

export default function VideoPlayerScreen({ route, navigation }) {
    const { videoId, title, description } = route.params;
    const [playing, setPlaying] = useState(true);

    const onStateChange = useCallback((state) => {
        if (state === "ended") {
            setPlaying(false);
        }
    }, []);

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Tonton video ini di MindfulEase: https://youtu.be/${videoId}`,
            });
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={28} color={theme.colors.textDark} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Pemutar Video</Text>
                    <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                        <Ionicons name="share-outline" size={24} color={theme.colors.textDark} />
                    </TouchableOpacity>
                </View>

                <View style={[styles.videoContainer, { height: VIDEO_HEIGHT }]}>
                    <YoutubePlayer
                        height={VIDEO_HEIGHT}
                        play={playing}
                        videoId={videoId}
                        onChangeState={onStateChange}
                        initialPlayerParams={{
                            modestbranding: 1,
                            rel: 0
                        }}
                    />
                </View>

                <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                    <View style={styles.metaContainer}>
                        <View style={styles.tagRow}>
                            <LinearGradient
                                colors={[theme.colors.primary, '#A5A6F6']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.tag}
                            >
                                <Text style={styles.tagText}>EDUKASI</Text>
                            </LinearGradient>
                            <View style={styles.sourceTag}>
                                <Ionicons name="logo-youtube" size={12} color="#FF0000" />
                                <Text style={styles.sourceText}>YouTube</Text>
                            </View>
                        </View>

                        <Text style={styles.title}>{title}</Text>

                        <View style={styles.divider} />

                        <Text style={styles.sectionHeader}>Deskripsi</Text>
                        <Text style={styles.description}>{description}</Text>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        height: 60,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.textDark,
    },
    actionButton: {
        padding: 8,
    },
    videoContainer: {
        backgroundColor: '#000',
        width: '100%',
        marginBottom: theme.spacing.m,
        ...theme.shadows.medium, // Helper shadow from theme if available
    },
    content: {
        flex: 1,
    },
    metaContainer: {
        paddingHorizontal: theme.spacing.l,
        paddingBottom: theme.spacing.xl,
    },
    tagRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
        gap: 10,
    },
    tag: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    tagText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    sourceTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#EEE',
        gap: 4,
    },
    sourceText: {
        fontSize: 12,
        color: theme.colors.textLight,
        fontWeight: '600',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        lineHeight: 30,
        marginBottom: theme.spacing.l,
    },
    divider: {
        height: 1,
        backgroundColor: '#EEE',
        marginBottom: theme.spacing.l,
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.textDark,
        marginBottom: theme.spacing.s,
    },
    description: {
        fontSize: 15,
        color: theme.colors.textSecondary || '#666',
        lineHeight: 24,
    },
});
