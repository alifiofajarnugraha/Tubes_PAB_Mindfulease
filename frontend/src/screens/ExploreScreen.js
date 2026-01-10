import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { theme as staticTheme } from '../utils/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { ARTICLES } from '../data/articles';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const GAP = 16;
const ITEM_WIDTH = (width - (GAP * 3)) / COLUMN_COUNT;

const FILTERS = [
    { id: 'all', label: 'Semua', icon: 'grid-outline' },
    { id: 'MEDITASI', label: 'Meditasi', icon: 'heart-outline' },
    { id: 'TEKNIK', label: 'Teknik', icon: 'happy-outline' },
    { id: 'TIDUR', label: 'Tidur', icon: 'moon-outline' },
    { id: 'MENTAL', label: 'Mental', icon: 'skull-outline' },
];

export default function ExploreScreen({ navigation }) {
    const { theme } = useTheme();
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredArticles = useMemo(() => {
        if (activeFilter === 'all') return ARTICLES;
        return ARTICLES.filter(item => item.category === activeFilter);
    }, [activeFilter]);

    const renderHeader = () => (
        <View style={styles.headerContainer}>
            {/* Title Section */}
            <View style={styles.titleSection}>
                <Ionicons name="moon" size={32} color={theme.colors.secondary} style={{ marginBottom: 8 }} />
                <Text style={[styles.screenTitle, { color: theme.colors.textDark }]}>Jelajah Cerita</Text>
                <Text style={[styles.screenSubtitle, { color: theme.colors.textLight }]}>
                    Cerita pengantar tidur yang menenangkan untuk membantu Anda terlelap.
                </Text>
            </View>

            {/* Filters */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterContainer}
            >
                {FILTERS.map((filter) => {
                    const isActive = activeFilter === filter.id;
                    return (
                        <TouchableOpacity
                            key={filter.id}
                            style={[
                                styles.filterBadge,
                                {
                                    backgroundColor: isActive ? theme.colors.primary : theme.colors.surface,
                                    borderColor: isActive ? theme.colors.primary : 'transparent',
                                    borderWidth: 1
                                }
                            ]}
                            onPress={() => setActiveFilter(filter.id)}
                        >
                            <Ionicons
                                name={filter.icon}
                                size={18}
                                color={isActive ? '#FFF' : theme.colors.textLight}
                                style={{ marginRight: 6 }}
                            />
                            <Text style={[
                                styles.filterText,
                                { color: isActive ? '#FFF' : theme.colors.textLight }
                            ]}>
                                {filter.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* Featured Card */}
            <View style={styles.featuredContainer}>
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.featuredCard}
                    onPress={() => navigation.navigate('MeditationTimer')} // Or specific featured action
                >
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80' }}
                        style={StyleSheet.absoluteFill}
                    />
                    <LinearGradient
                        colors={['rgba(11, 31, 90, 0.2)', 'rgba(3, 23, 76, 0.9)']}
                        style={StyleSheet.absoluteFill}
                    />
                    <View style={styles.featuredContent}>
                        <View style={styles.featuredIconLock}>
                            <Ionicons name="lock-closed" size={12} color="#FFF" />
                        </View>
                        <Text style={styles.featuredTitle}>The Ocean Moon</Text>
                        <Text style={styles.featuredSubtitle}>Campuran suara tidur populer tanpa henti selama 8 jam</Text>
                        <TouchableOpacity style={styles.startButton}>
                            <Text style={styles.startButtonText}>MULAI</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ArticleDetail', { article: item })}
        >
            <Image
                source={{ uri: item.image }}
                style={styles.thumbnail}
            />
            <View style={styles.textContainer}>
                <Text style={[styles.title, { color: theme.colors.textDark }]} numberOfLines={1}>
                    {item.title}
                </Text>
                <Text style={[styles.subtitle, { color: theme.colors.textLight }]}>
                    {item.readTime} • {item.category}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <FlatList
                data={filteredArticles}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={COLUMN_COUNT}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={renderHeader}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: staticTheme.colors.background,
    },
    listContent: {
        padding: GAP,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        gap: GAP,
    },
    headerContainer: {
        marginBottom: staticTheme.spacing.l,
    },
    titleSection: {
        alignItems: 'center',
        marginBottom: staticTheme.spacing.l,
        paddingHorizontal: staticTheme.spacing.l,
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    screenSubtitle: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
        paddingHorizontal: 20,
    },
    filterContainer: {
        paddingHorizontal: staticTheme.spacing.s, // adjust to look centered or padded
        marginBottom: staticTheme.spacing.xl,
        paddingBottom: 4,
    },
    filterBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        marginHorizontal: 6,
        ...staticTheme.shadows.small,
    },
    filterText: {
        fontSize: 14,
        fontWeight: '600',
    },
    featuredContainer: {
        marginBottom: staticTheme.spacing.l,
    },
    featuredCard: {
        height: 220,
        borderRadius: 20,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        ...staticTheme.shadows.medium,
    },
    featuredContent: {
        padding: 20,
        alignItems: 'center',
    },
    featuredTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFF', // Always white on featured image
        marginBottom: 8,
        fontFamily: 'serif', // Try to match the elegant serif font
        textAlign: 'center',
    },
    featuredSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.9)',
        marginBottom: 16,
        textAlign: 'center',
    },
    startButton: {
        backgroundColor: '#F0F0F0',
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 20,
    },
    startButtonText: {
        color: staticTheme.colors.textDark, // Dark text on light button
        fontWeight: 'bold',
        fontSize: 12,
        letterSpacing: 1,
    },
    featuredIconLock: {
        position: 'absolute',
        top: 12,
        left: 12,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: ITEM_WIDTH,
        marginBottom: 20,
    },
    thumbnail: {
        width: '100%',
        height: ITEM_WIDTH * 0.75, // 4:3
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
