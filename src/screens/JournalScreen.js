import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { Card } from '../components/Card';
import { getJournals } from '../utils/storage';

export default function JournalScreen({ navigation }) {
    const [journals, setJournals] = useState([]);

    useFocusEffect(
        useCallback(() => {
            loadJournals();
        }, [])
    );

    const loadJournals = async () => {
        const data = await getJournals();
        setJournals(data);
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('JournalDetail', { journal: item })}>
            <Card style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
                </View>
                <Text style={styles.preview} numberOfLines={2}>{item.content}</Text>
                {item.mood && (
                    <View style={styles.moodBadge}>
                        <Text style={styles.moodText}>{item.mood}</Text>
                    </View>
                )}
            </Card>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <Text style={styles.screenTitle}>Jurnal Saya</Text>
                <TouchableOpacity onPress={() => navigation.navigate('JournalEditor')}>
                    <Ionicons name="add-circle" size={40} color={theme.colors.primary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={journals}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Belum ada catatan.</Text>
                        <Text style={styles.emptySubText}>Mulai tulis perasaanmu hari ini.</Text>
                    </View>
                }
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
        padding: theme.spacing.m,
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.textDark,
    },
    list: {
        padding: theme.spacing.m,
    },
    card: {
        marginBottom: theme.spacing.m,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.s,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.textDark,
        flex: 1,
    },
    date: {
        fontSize: 12,
        color: theme.colors.textLight,
    },
    preview: {
        fontSize: 14,
        color: theme.colors.textDark,
    },
    moodBadge: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.secondary + '40', // opacity
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
        marginTop: 8,
    },
    moodText: {
        fontSize: 12,
        color: theme.colors.textDark,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 18,
        color: theme.colors.textDark,
        fontWeight: '600',
    },
    emptySubText: {
        color: theme.colors.textLight,
        marginTop: 8,
    },
});
