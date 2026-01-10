import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { theme as staticTheme } from '../utils/theme';
import { getMeditationVideos } from '../services/youtube';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const GAP = 16;
const ITEM_WIDTH = (width - (GAP * 3)) / COLUMN_COUNT;

export default function EducationScreen({ navigation }) {
    const { theme } = useTheme();
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadVideos();
    }, []);

    const loadVideos = async () => {
        setLoading(true);
        const data = await getMeditationVideos();
        setVideos(data);
        setLoading(false);
    };

    const openVideo = (videoItem) => {
        navigation.navigate('VideoPlayer', {
            videoId: videoItem.id.videoId,
            title: videoItem.snippet.title,
            description: videoItem.snippet.description
        });
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => openVideo(item)}
            activeOpacity={0.8}
        >
            <Image
                source={{ uri: item.snippet.thumbnails.medium.url }}
                style={styles.thumbnail}
            />
            <View style={styles.textContainer}>
                <Text style={[styles.title, { color: theme.colors.textDark }]} numberOfLines={1}>
                    {item.snippet.title}
                </Text>
                <Text style={[styles.subtitle, { color: theme.colors.textLight }]}>
                    10 MIN • MEDITASI
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Custom Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={[styles.backButton, { backgroundColor: theme.colors.surface }]}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={theme.colors.textDark} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.colors.textDark }]}>Video Edukasi</Text>
                <View style={{ width: 44 }} />
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={videos}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.videoId}
                    numColumns={COLUMN_COUNT}
                    contentContainerStyle={styles.listContent}
                    columnWrapperStyle={styles.columnWrapper}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: staticTheme.colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: staticTheme.spacing.l,
        paddingVertical: staticTheme.spacing.m,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        ...staticTheme.shadows.small,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: staticTheme.colors.textDark,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        padding: GAP,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        gap: GAP,
    },
    card: {
        width: ITEM_WIDTH,
        marginBottom: 20,
    },
    thumbnail: {
        width: '100%',
        height: ITEM_WIDTH * 0.75, // 4:3 aspect ratio roughly
        borderRadius: 16,
        backgroundColor: '#eee',
        marginBottom: 8,
    },
    textContainer: {
        paddingHorizontal: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: staticTheme.colors.textDark,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 10,
        fontWeight: '600',
        color: staticTheme.colors.textLight,
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    }
});
