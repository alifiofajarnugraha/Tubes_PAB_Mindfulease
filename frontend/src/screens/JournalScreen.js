import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { getJournalsFromDB } from '../services/api';

const { width } = Dimensions.get('window');

export default function JournalScreen({ navigation }) {
    const { theme } = useTheme();
    const [journals, setJournals] = useState([]);

    useFocusEffect(
        useCallback(() => {
            loadJournals();
        }, [])
    );

    const loadJournals = async () => {
        const data = await getJournalsFromDB();
        // Sort by date desc
        const sorted = data?.sort((a, b) => new Date(b.date) - new Date(a.date)) || [];
        setJournals(sorted);
    };

    const renderItem = ({ item }) => {
        const dateObj = new Date(item.date);
        const day = dateObj.getDate();
        const month = dateObj.toLocaleString('default', { month: 'short' });

        return (
            <TouchableOpacity onPress={() => navigation.navigate('JournalDetail', { journal: item })} activeOpacity={0.9}>
                <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
                    <View style={styles.dateBox}>
                        <Text style={[styles.dateDay, { color: theme.colors.primary }]}>{day}</Text>
                        <Text style={[styles.dateMonth, { color: theme.colors.textLight }]}>{month}</Text>
                    </View>
                    <View style={styles.contentBox}>
                        <View style={styles.contentHeader}>
                            <Text style={[styles.title, { color: theme.colors.textDark }]} numberOfLines={1}>{item.title}</Text>
                            {item.mood && (
                                <View style={[styles.moodBadge, { backgroundColor: theme.colors.primary + '20' }]}>
                                    <Text style={[styles.moodText, { color: theme.colors.primary }]}>{item.mood}</Text>
                                </View>
                            )}
                        </View>
                        <Text style={[styles.preview, { color: theme.colors.textLight }]} numberOfLines={2}>
                            {item.content}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.textDark} />
                </TouchableOpacity>
                <Text style={[styles.screenTitle, { color: theme.colors.textDark }]}>Jurnal Saya</Text>
                <View style={{ width: 40 }} />
            </View>

            <FlatList
                data={journals}
                renderItem={renderItem}
                keyExtractor={item => item.id?.toString() || Math.random().toString()}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <View style={[styles.emptyIconInfo, { backgroundColor: theme.colors.surface }]}>
                            <Ionicons name="book-outline" size={60} color={theme.colors.primary} />
                        </View>
                        <Text style={[styles.emptyText, { color: theme.colors.textDark }]}>Belum ada catatan</Text>
                        <Text style={[styles.emptySubText, { color: theme.colors.textLight }]}>
                            Curahkan isi hatimu hari ini.
                        </Text>
                    </View>
                }
            />

            <TouchableOpacity
                style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                onPress={() => navigation.navigate('JournalEditor')}
            >
                <Ionicons name="add" size={32} color="#FFF" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    backButton: {
        padding: 4,
    },
    screenTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    list: {
        padding: 24,
        paddingBottom: 100, // Space for FAB
    },
    card: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        alignItems: 'center',
    },
    dateBox: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingRight: 16,
        borderRightWidth: 1,
        borderRightColor: 'rgba(0,0,0,0.05)',
        marginRight: 16,
        width: 60,
    },
    dateDay: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    dateMonth: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    contentBox: {
        flex: 1,
    },
    contentHeader: {

        marginBottom: 4,
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    moodBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    moodText: {
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    preview: {
        fontSize: 13,
        lineHeight: 18,
    },
    fab: {
        position: 'absolute',
        bottom: 32,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyIconInfo: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    emptySubText: {
        fontSize: 14,
    },
});
