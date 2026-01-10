import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ArticleDetailScreen({ route, navigation }) {
    const { article } = route.params;
    const scrollY = useRef(new Animated.Value(0)).current;

    const headerOpacity = scrollY.interpolate({
        inputRange: [0, 150],
        outputRange: [0, 1],
        extrapolate: 'clamp'
    });

    return (
        <View style={styles.container}>
            {/* Custom Sticky Header */}
            <Animated.View style={[styles.stickyHeader, { opacity: headerOpacity }]}>
                <View style={styles.headerOverlay} />
                <Text style={styles.stickyTitle} numberOfLines={1}>{article.title}</Text>
            </Animated.View>

            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <View style={styles.backButtonCircle}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.textDark} />
                </View>
            </TouchableOpacity>

            <Animated.ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
            >
                {/* Hero Header */}
                <View style={[styles.heroHeader, { backgroundColor: article.color }]}>
                    <LinearGradient
                        colors={[article.color, 'rgba(0,0,0,0.1)']}
                        style={StyleSheet.absoluteFill}
                    />
                    <View style={styles.heroContent}>
                        <View style={styles.categoryTag}>
                            <Text style={styles.categoryText}>ARTIKEL</Text>
                        </View>
                        <Text style={styles.heroTitle}>{article.title}</Text>
                        <View style={styles.metaRow}>
                            <Ionicons name="time-outline" size={16} color="rgba(255,255,255,0.9)" />
                            <Text style={styles.metaText}>Baca 5 Menit</Text>
                        </View>
                    </View>

                    {/* Decorative Circle */}
                    <View style={styles.decorativeCircle} />
                </View>

                {/* Content Body */}
                <View style={styles.bodyContainer}>
                    <Text style={styles.introText}>{article.desc}</Text>

                    <View style={styles.divider} />

                    <View style={styles.contentSection}>
                        <Text style={styles.paragraph}>
                            {article.content || "Konten lengkap artikel belum tersedia. Ini adalah placeholder untuk konten edukasi yang mendalam tentang topik mindfulness dan kesehatan mental. Di masa depan, bagian ini akan berisi panduan langkah demi langkah, manfaat ilmiah, dan tips praktis yang dapat diterapkan sehari-hari."}
                        </Text>

                        <Text style={styles.subHeading}>Mengapa ini Penting?</Text>
                        <Text style={styles.paragraph}>
                            Mindfulness adalah kemampuan dasar manusia untuk hadir sepenuhnya, sadar di mana kita berada dan apa yang kita lakukan, serta tidak terlalu reaktif atau kewalahan dengan apa yang terjadi di sekitar kita. Melatih mindfulness dapat membantu Anda dalam berbagai aspek kehidupan.
                        </Text>

                        <View style={styles.highlightBox}>
                            <Ionicons name="bulb" size={24} color={article.color} style={{ marginBottom: 8 }} />
                            <Text style={[styles.highlightTitle, { color: article.color }]}>Tips Praktis</Text>
                            <Text style={styles.highlightText}>
                                Cobalah luangkan waktu 5 menit setiap pagi sebelum mengecek handphone Anda. Fokuskan pikiran pada napas dan niatkan hari yang positif.
                            </Text>
                        </View>

                        <Text style={styles.subHeading}>Manfaat Utama</Text>
                        <View style={styles.checkList}>
                            {[
                                'Mengurangi stres dan kecemasan berlebih.',
                                'Meningkatkan fokus dan konsentrasi kerja.',
                                'Memperbaiki kualitas tidur malam hari.',
                                'Membantu regulasi emosi yang lebih baik.'
                            ].map((point, index) => (
                                <View key={index} style={styles.checkItem}>
                                    <Ionicons name="checkmark-circle" size={20} color={theme.colors.success} />
                                    <Text style={styles.checkText}>{point}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    <TouchableOpacity style={[styles.actionButton, { backgroundColor: article.color }]} onPress={() => navigation.goBack()}>
                        <Text style={styles.actionButtonText}>Selesai Membaca</Text>
                    </TouchableOpacity>
                </View>
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    stickyHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 90,
        justifyContent: 'flex-end',
        paddingBottom: 15,
        alignItems: 'center',
        zIndex: 10,
        backgroundColor: 'rgba(255,255,255,0.95)',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    stickyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        width: '60%',
        textAlign: 'center',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 20,
    },
    backButtonCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    heroHeader: {
        height: 380,
        justifyContent: 'center',
        paddingHorizontal: theme.spacing.xl,
        paddingBottom: 40,
        position: 'relative',
        overflow: 'hidden',
    },
    heroContent: {
        zIndex: 2,
        marginTop: 40
    },
    decorativeCircle: {
        position: 'absolute',
        bottom: -100,
        right: -50,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(255,255,255,0.15)',
    },
    categoryTag: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    categoryText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: '800', // Extra bold
        color: '#FFFFFF',
        lineHeight: 44,
        marginBottom: 16,
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    metaText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 14,
        fontWeight: '500',
    },
    bodyContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -32,
        paddingHorizontal: theme.spacing.l,
        paddingTop: theme.spacing.xl,
        paddingBottom: 40,
    },
    introText: {
        fontSize: 20,
        fontWeight: '600',
        color: theme.colors.textDark,
        lineHeight: 30,
        fontFamily: 'serif', // Gives it a nice editorial feel
        fontStyle: 'italic',
        marginBottom: 24,
    },
    divider: {
        height: 4,
        width: 40,
        backgroundColor: '#F0F0F0',
        borderRadius: 2,
        marginBottom: 24,
    },
    contentSection: {
        marginBottom: 32,
    },
    subHeading: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginBottom: 16,
        marginTop: 16,
    },
    paragraph: {
        fontSize: 17,
        lineHeight: 28,
        color: '#444', // Slightly softer black
        marginBottom: 16,
        textAlign: 'justify'
    },
    highlightBox: {
        backgroundColor: theme.colors.surface,
        padding: 24,
        borderRadius: 16,
        marginVertical: 24,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.primary, // Will be overridden or default
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    highlightTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    highlightText: {
        fontSize: 16,
        color: theme.colors.textDark,
        lineHeight: 24,
    },
    checkList: {
        gap: 12,
        marginTop: 8,
    },
    checkItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    checkText: {
        fontSize: 16,
        color: theme.colors.textDark,
        flex: 1,
        lineHeight: 22,
    },
    actionButton: {
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});
