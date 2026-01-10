import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, Switch } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { getJournals, getMoods } from '../utils/storage';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
    const { user, logout } = useContext(AuthContext);
    const { theme, isDarkMode, toggleTheme } = useTheme();
    const [stats, setStats] = useState({
        journalCount: 0,
        moodCount: 0,
        meditationMinutes: 125, // Mock data for now
        streak: 5 // Mock data
    });

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        const journals = await getJournals();
        const moods = await getMoods();
        setStats(prev => ({
            ...prev,
            journalCount: journals.length,
            moodCount: moods.length
        }));
    };

    const handleLogout = () => {
        Alert.alert(
            "Konfirmasi Keluar",
            "Apakah Anda yakin ingin keluar dari akun?",
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Keluar",
                    style: "destructive",
                    onPress: async () => {
                        await logout();
                        // Navigation automatically handled by AuthContext (MainNavigator switches to AuthStack)
                    }
                }
            ]
        );
    };

    const SettingItem = ({ icon, title, subtitle, onPress, color = theme.colors.textDark }) => (
        <TouchableOpacity style={styles.settingItem} onPress={onPress}>
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.surface }]}>
                <Ionicons name={icon} size={22} color={theme.colors.primary} />
            </View>
            <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color }]}>{title}</Text>
                {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textLight} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                {/* Header Profile */}
                <View style={styles.profileHeader}>
                    <View style={[styles.avatarContainer, { backgroundColor: theme.colors.primary }]}>
                        <Ionicons name="person" size={40} color={theme.colors.white} />
                    </View>
                    <Text style={[styles.userName, { color: theme.colors.textDark }]}>{user?.username || 'Pengguna'}</Text>
                    <Text style={[styles.userLevel, { color: theme.colors.textLight }]}>{user?.email || 'user@example.com'}</Text>
                </View>

                {/* Stats Grid */}
                <View style={[styles.statsContainer, { backgroundColor: theme.colors.surface }]}>
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: theme.colors.primary }]}>{stats.moodCount}</Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textLight }]}>Mood</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: theme.colors.primary }]}>{stats.journalCount}</Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textLight }]}>Jurnal</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: theme.colors.primary }]}>{stats.streak}</Text>
                        <Text style={[styles.statLabel, { color: theme.colors.textLight }]}>Streak</Text>
                    </View>
                </View>

                {/* Premium Banner (Upsell) */}
                <View style={styles.premiumCard}>
                    <View style={styles.premiumContent}>
                        <Text style={styles.premiumTitle}>Upgrade ke Premium</Text>
                        <Text style={styles.premiumDesc}>Dapatkan akses ke 100+ meditasi eksklusif dan statistik mendalam.</Text>
                    </View>
                    <TouchableOpacity style={[styles.premiumButton, { backgroundColor: theme.colors.primary }]}>
                        <Text style={styles.premiumBtnText}>Upgrade</Text>
                    </TouchableOpacity>
                </View>

                {/* Settings Section */}
                <Text style={[styles.sectionTitle, { color: theme.colors.textDark }]}>Pengaturan</Text>
                <View style={[styles.settingsGroup, { backgroundColor: theme.colors.surface }]}>
                    <SettingItem
                        icon="notifications-outline"
                        title="Notifikasi"
                        subtitle="Atur jadwal meditasi harian"
                        onPress={() => Alert.alert("Coming Soon", "Fitur notifikasi akan segera hadir!")}
                        color={theme.colors.textDark}
                    />

                    {/* Dark Mode Switch */}
                    <View style={styles.settingItem}>
                        <View style={[styles.iconContainer, { backgroundColor: theme.colors.surface }]}>
                            <Ionicons name="moon-outline" size={22} color={theme.colors.primary} />
                        </View>
                        <View style={styles.settingText}>
                            <Text style={[styles.settingTitle, { color: theme.colors.textDark }]}>Mode Gelap</Text>
                            <Text style={[styles.settingSubtitle, { color: theme.colors.textLight }]}>Ganti tampilan aplikasi</Text>
                        </View>
                        <Switch
                            trackColor={{ false: "#767577", true: theme.colors.primary }}
                            thumbColor={isDarkMode ? "#fff" : "#f4f3f4"}
                            onValueChange={toggleTheme}
                            value={isDarkMode}
                        />
                    </View>

                    <SettingItem
                        icon="lock-closed-outline"
                        title="Privasi & Keamanan"
                        onPress={() => { }}
                        color={theme.colors.textDark}
                    />
                    <SettingItem
                        icon="help-circle-outline"
                        title="Bantuan"
                        onPress={() => { }}
                        color={theme.colors.textDark}
                    />
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Keluar</Text>
                </TouchableOpacity>

                <Text style={[styles.versionText, { color: theme.colors.textLight }]}>MindfulEase v1.0.0 (Beta)</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.l,
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
        ...theme.shadows.medium,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginBottom: 4,
    },
    userLevel: {
        fontSize: 14,
        color: theme.colors.textLight,
        fontWeight: '500',
    },
    statsContainer: {
        flexDirection: 'row',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.l,
        padding: theme.spacing.l,
        marginBottom: theme.spacing.xl,
        justifyContent: 'space-between',
        ...theme.shadows.small,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: theme.colors.textLight,
    },
    divider: {
        width: 1,
        backgroundColor: '#eee',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginBottom: theme.spacing.m,
        marginLeft: theme.spacing.s,
    },
    settingsGroup: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.l,
        padding: theme.spacing.s,
        marginBottom: theme.spacing.xl,
        ...theme.shadows.small,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.m,
    },
    settingText: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: '500',
    },
    settingSubtitle: {
        fontSize: 12,
        color: theme.colors.textLight,
        marginTop: 2,
    },
    premiumCard: {
        backgroundColor: theme.colors.textDark,
        borderRadius: theme.borderRadius.l,
        padding: theme.spacing.l,
        marginBottom: theme.spacing.xl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    premiumContent: {
        flex: 1,
        marginRight: theme.spacing.m,
    },
    premiumTitle: {
        color: theme.colors.white,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    premiumDesc: {
        color: '#ccc',
        fontSize: 12,
        lineHeight: 16,
    },
    premiumButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        borderRadius: theme.borderRadius.m,
    },
    premiumBtnText: {
        color: theme.colors.white,
        fontSize: 12,
        fontWeight: 'bold',
    },
    logoutButton: {
        alignItems: 'center',
        padding: theme.spacing.m,
        marginBottom: theme.spacing.xl,
    },
    logoutText: {
        color: '#FF6B6B',
        fontSize: 16,
        fontWeight: '600',
    },
    versionText: {
        textAlign: 'center',
        color: theme.colors.textLight,
        fontSize: 12,
        marginBottom: theme.spacing.xl,
    },
});
