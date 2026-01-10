import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { theme as staticTheme } from '../utils/theme';
import { Card } from '../components/Card';
import { getMoodsFromDB, saveMoodToDB } from '../services/api';

const MOODS = ['🙂', '😐', '😔', '😣', '😡', '😴'];

export default function MoodTrackerScreen() {
    const { theme } = useTheme();
    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadMoods();
    }, []);

    const loadMoods = async () => {
        const data = await getMoodsFromDB();
        setHistory(data);
    };

    const handleSelectMood = async (mood) => {
        const newMood = {
            mood,
            note: '', // Bisa ditambahkan input note nanti
        };
        await saveMoodToDB(newMood);
        await loadMoods(); // Refresh list
    };

    const renderHistoryItem = ({ item }) => (
        <View style={[styles.historyItem, { backgroundColor: theme.colors.surface }]}>
            <Text style={styles.historyEmoji}>{item.mood}</Text>
            <Text style={[styles.historyDate, { color: theme.colors.textLight }]}>
                {new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.colors.textDark }]}>Bagaimana perasaanmu?</Text>
            </View>

            <View style={styles.grid}>
                {MOODS.map((emoji) => (
                    <TouchableOpacity
                        key={emoji}
                        style={[styles.moodBtn, { backgroundColor: theme.colors.surface }]}
                        onPress={() => handleSelectMood(emoji)}
                    >
                        <Text style={styles.emoji}>{emoji}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={[styles.sectionTitle, { color: theme.colors.textDark }]}>Riwayat Mood</Text>
            <FlatList
                data={history}
                renderItem={renderHistoryItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: staticTheme.colors.background,
    },
    header: {
        padding: staticTheme.spacing.xl,
        alignItems: 'center',
    },
    title: {
        ...staticTheme.typography.header,
        color: staticTheme.colors.textDark,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: staticTheme.spacing.m,
    },
    moodBtn: {
        width: 70,
        height: 70,
        margin: staticTheme.spacing.s,
        backgroundColor: staticTheme.colors.surface,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        ...staticTheme.shadows.medium,
    },
    emoji: {
        fontSize: 32,
    },
    sectionTitle: {
        ...staticTheme.typography.subheader,
        color: staticTheme.colors.textDark,
        marginLeft: staticTheme.spacing.l,
        marginTop: staticTheme.spacing.l,
    },
    list: {
        padding: staticTheme.spacing.l,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: staticTheme.colors.surface,
        padding: staticTheme.spacing.m,
        borderRadius: staticTheme.borderRadius.m,
        marginBottom: staticTheme.spacing.s,
        ...staticTheme.shadows.small,
    },
    historyEmoji: {
        fontSize: 24,
        marginRight: staticTheme.spacing.m,
    },
    historyDate: {
        ...staticTheme.typography.body,
        fontSize: 14,
        color: staticTheme.colors.textLight,
    },
});
