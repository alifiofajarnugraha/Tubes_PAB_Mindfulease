import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../utils/theme';
import { Card } from '../components/Card';
import { getMoods, saveMood } from '../utils/storage';

const MOODS = ['🙂', '😐', '😔', '😣', '😡', '😴'];

export default function MoodTrackerScreen() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadMoods();
    }, []);

    const loadMoods = async () => {
        const data = await getMoods();
        setHistory(data);
    };

    const handleSelectMood = async (mood) => {
        const newMood = {
            id: Date.now().toString(),
            mood,
            date: new Date().toISOString(),
        };
        await saveMood(newMood);
        await loadMoods();
    };

    const renderHistoryItem = ({ item }) => (
        <View style={styles.historyItem}>
            <Text style={styles.historyEmoji}>{item.mood}</Text>
            <Text style={styles.historyDate}>
                {new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Bagaimana perasaanmu?</Text>
            </View>

            <View style={styles.grid}>
                {MOODS.map((emoji) => (
                    <TouchableOpacity
                        key={emoji}
                        style={styles.moodBtn}
                        onPress={() => handleSelectMood(emoji)}
                    >
                        <Text style={styles.emoji}>{emoji}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.sectionTitle}>Riwayat Mood</Text>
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
        backgroundColor: theme.colors.background,
    },
    header: {
        padding: theme.spacing.xl,
        alignItems: 'center',
    },
    title: {
        ...theme.typography.header,
        color: theme.colors.textDark,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: theme.spacing.m,
    },
    moodBtn: {
        width: 70,
        height: 70,
        margin: theme.spacing.s,
        backgroundColor: theme.colors.surface,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        ...theme.shadows.medium,
    },
    emoji: {
        fontSize: 32,
    },
    sectionTitle: {
        ...theme.typography.subheader,
        color: theme.colors.textDark,
        marginLeft: theme.spacing.l,
        marginTop: theme.spacing.l,
    },
    list: {
        padding: theme.spacing.l,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.s,
        ...theme.shadows.small,
    },
    historyEmoji: {
        fontSize: 24,
        marginRight: theme.spacing.m,
    },
    historyDate: {
        ...theme.typography.body,
        fontSize: 14,
        color: theme.colors.textLight,
    },
});
