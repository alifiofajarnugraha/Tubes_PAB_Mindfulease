import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { affirmations } from '../data/affirmations';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { theme as staticTheme } from '../utils/theme';

const { width } = Dimensions.get('window');

const CAROUSEL_IMAGES = [
    {
        id: '1',
        uri: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Temukan Ketenangan'
    },
    {
        id: '2',
        uri: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Bernapas Lebih Lega'
    },
    {
        id: '3',
        uri: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Mulai Hari Ini'
    }
];

const FEATURES = [
    {
        id: 'meditation',
        title: 'Meditasi',
        subtitle: 'Musik & panduan untuk ketenangan pikiran',
        route: 'Meditasi',
        imageUri: 'https://cdn-icons-png.flaticon.com/512/2647/2647585.png', // Yoga
    },
    {
        id: 'breathing',
        title: 'Latihan Pernapasan',
        subtitle: 'Teknik relaksasi paru-paru & fokus',
        route: 'Napas',
        imageUri: 'https://cdn-icons-png.flaticon.com/512/2647/2647614.png', // Lungs/Breathing
    },
    {
        id: 'journal',
        title: 'Jurnal Harian',
        subtitle: 'Catat perasaan & refleksi hari ini',
        route: 'Jurnal',
        imageUri: 'https://cdn-icons-png.flaticon.com/512/2647/2647625.png', // Writing/Sun (Energy) - close enough
    },
    {
        id: 'education',
        title: 'Video Edukasi',
        subtitle: 'Pelajari mindfulness melalui video',
        route: 'Education',
        imageUri: 'https://cdn-icons-png.flaticon.com/512/3074/3074767.png', // Video/Play
    },
    {
        id: 'articles',
        title: 'Artikel Bacaan',
        subtitle: 'Wawasan & tips kesehatan mental',
        route: 'ArticleList',
        imageUri: 'https://cdn-icons-png.flaticon.com/512/2965/2965879.png', // Reading
    }
];

const MOODS = [
    { id: 'relax', label: 'Santai', icon: 'leaf', color: '#219EBC', route: 'Napas' },
    { id: 'focus', label: 'Fokus', icon: 'eye', color: '#023047', route: 'MeditationTimer', params: { mode: 'focus' } }, // Using Timer as generic focus tool
    { id: 'anxious', label: 'Cemas', icon: 'thunderstorm', color: '#FFB703', route: 'MoodTracker' },
];

export default function HomeScreen({ navigation }) {
    const { user } = useContext(AuthContext);
    const { theme } = useTheme();
    const [dailyAffirmation, setDailyAffirmation] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef(null);

    useEffect(() => {
        // Auto scroll setup
        const scrollInterval = setInterval(() => {
            let nextIndex = activeIndex + 1;
            if (nextIndex >= CAROUSEL_IMAGES.length) nextIndex = 0;
            if (flatListRef.current) {
                setActiveIndex(nextIndex);
                flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
            }
        }, 5000);
        return () => clearInterval(scrollInterval);
    }, [activeIndex]);

    const onViewRef = useRef(({ viewableItems }) => {
        if (viewableItems && viewableItems.length > 0) setActiveIndex(viewableItems[0].index);
    });
    const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

    useEffect(() => {
        setDailyAffirmation(affirmations[Math.floor(Math.random() * affirmations.length)]);
    }, []);

    const renderCarouselItem = ({ item }) => (
        <View style={styles.carouselItem}>
            <Image source={{ uri: item.uri }} style={styles.carouselImage} />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.carouselOverlay}>
                <Text style={styles.carouselTitle}>{item.title}</Text>
            </LinearGradient>
        </View>
    );

    // Grid Feature Card Component
    const FeatureCard = ({ title, route, imageUri, color }) => (
        <TouchableOpacity
            style={[styles.featureCard, { backgroundColor: theme.colors.surface }]}
            onPress={() => navigation.navigate(route)}
            activeOpacity={0.9}
        >
            <View style={[styles.featureIconContainer, { backgroundColor: theme.colors.background }]}>
                <Image source={{ uri: imageUri }} style={styles.featureImage} />
            </View>
            <View style={styles.featureInfo}>
                <Text style={[styles.featureTitle, { color: theme.colors.textDark }]} numberOfLines={2}>{title}</Text>
                <View style={styles.featureArrow}>
                    <Ionicons name="arrow-forward" size={16} color={theme.colors.primary} />
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={[styles.welcomeText, { color: theme.colors.textDark }]}>
                            Hai, {user?.username?.split(' ')[0] || 'Teman'}!
                        </Text>
                        <Text style={[styles.subtitleText, { color: theme.colors.textLight }]}>
                            Bagaimana perasaanmu hari ini?
                        </Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/100?img=3' }}
                            style={styles.avatar}
                        />
                    </TouchableOpacity>
                </View>

                {/* Mood Row */}
                <View style={styles.moodContainer}>
                    {MOODS.map((mood) => (
                        <TouchableOpacity key={mood.id} style={styles.moodItem} onPress={() => navigation.navigate(mood.route, mood.params)}>
                            <View style={[styles.moodIcon, { backgroundColor: theme.colors.surface }]}>
                                <Ionicons name={mood.icon} size={28} color={mood.color} />
                            </View>
                            <Text style={[styles.moodLabel, { color: theme.colors.textLight }]}>{mood.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Carousel */}
                <View style={styles.carouselContainer}>
                    <FlatList
                        ref={flatListRef}
                        data={CAROUSEL_IMAGES}
                        renderItem={renderCarouselItem}
                        keyExtractor={item => item.id}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onViewableItemsChanged={onViewRef.current}
                        viewabilityConfig={viewConfigRef.current}
                        snapToInterval={width - 48}
                        decelerationRate="fast"
                        getItemLayout={(data, index) => ({
                            length: width - 48,
                            offset: (width - 48) * index,
                            index,
                        })}
                    />
                    <View style={styles.pagination}>
                        {CAROUSEL_IMAGES.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.paginationDot,
                                    index === activeIndex
                                        ? { backgroundColor: theme.colors.primary, width: 20 }
                                        : { backgroundColor: theme.colors.textLight + '50' }
                                ]}
                            />
                        ))}
                    </View>
                </View>

                {/* Affirmation (Moved Below Carousel) */}
                <LinearGradient
                    colors={theme.colors.gradientPrimary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.affirmationCard}
                >
                    <View style={styles.affirmationHeader}>
                        <Ionicons name="sparkles" size={20} color="rgba(255,255,255,0.8)" />
                        <Text style={styles.affirmationLabel}>Afirmasi Harian</Text>
                    </View>
                    <Text style={styles.affirmationText}>"{dailyAffirmation}"</Text>
                </LinearGradient>

                {/* Features Grid (2 Columns) */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: theme.colors.textDark }]}>Fitur Utama</Text>
                </View>

                <View style={styles.gridContainer}>
                    {FEATURES.map((feature) => (
                        <FeatureCard
                            key={feature.id}
                            title={feature.title}
                            route={feature.route}
                            imageUri={feature.imageUri}
                        />
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 24,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    welcomeText: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    subtitleText: {
        fontSize: 14,
        marginTop: 4,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#DDD',
    },
    moodContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    moodItem: {
        alignItems: 'center',
    },
    moodIcon: {
        width: 64,
        height: 64,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    moodLabel: {
        fontSize: 12,
        fontWeight: '500',
    },
    carouselContainer: {
        marginBottom: 24,
        borderRadius: 20,
    },
    carouselItem: {
        width: width - 48,
        height: 160,
        borderRadius: 20,
        overflow: 'hidden',
    },
    carouselImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        borderRadius: 20,
    },
    carouselOverlay: {
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: 60,
        justifyContent: 'center', paddingHorizontal: 16,
    },
    carouselTitle: {
        color: '#FFF', fontWeight: 'bold', fontSize: 16,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 12,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    affirmationCard: {
        borderRadius: 24,
        padding: 24,
        marginBottom: 32, // More space after affirmation
    },
    affirmationHeader: {
        flexDirection: 'row', alignItems: 'center', marginBottom: 12,
    },
    affirmationLabel: {
        color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: 'bold', marginLeft: 8, letterSpacing: 1, textTransform: 'uppercase',
    },
    affirmationText: {
        color: '#FFF', fontSize: 18, fontStyle: 'italic', lineHeight: 28,
    },
    sectionHeader: {
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 16, // Works in React Native 0.71+
    },
    featureCard: {
        width: (width - 48 - 16) / 2, // (Total width - padding - gap) / 2
        borderRadius: 24,
        padding: 16,
        marginBottom: 16, // Fallback if gap fails or for bottom spacing
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        height: 160,
        justifyContent: 'space-between',
    },
    featureIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureImage: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
    },
    featureInfo: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    featureArrow: {
        alignSelf: 'flex-end',
    },
});
