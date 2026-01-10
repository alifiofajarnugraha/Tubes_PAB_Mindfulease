import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { theme } from '../utils/theme';

export default function JournalDetailScreen({ route, navigation }) {
    const { journal } = route.params;

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <Button
                    title="Edit"
                    variant="secondary"
                    onPress={() => navigation.navigate('JournalEditor', { journal })}
                    style={{ paddingVertical: 6, paddingHorizontal: 12, marginRight: 10, minWidth: 60 }}
                    textStyle={{ fontSize: 14 }}
                />
            ),
            title: 'Detail Jurnal',
            headerStyle: { backgroundColor: theme.colors.background },
            headerTitleStyle: { color: theme.colors.textDark, fontWeight: 'bold' },
            headerTintColor: theme.colors.textDark,
        });
    }, [navigation, journal, theme]);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.date}>
                    {new Date(journal.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </Text>
                <Text style={styles.title}>{journal.title}</Text>

                {journal.mood && (
                    <View style={styles.moodContainer}>
                        <Text style={styles.moodEmoji}>{journal.mood}</Text>
                    </View>
                )}

                <View style={styles.divider} />

                <Text style={styles.body}>{journal.content}</Text>
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    title="Edit Jurnal"
                    onPress={() => navigation.navigate('JournalEditor', { journal })}
                />
            </View>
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
    date: {
        fontSize: 14,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.s,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginBottom: theme.spacing.m,
    },
    moodContainer: {
        marginBottom: theme.spacing.m,
    },
    moodEmoji: {
        fontSize: 32,
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginBottom: theme.spacing.m,
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
        color: theme.colors.textDark,
    },
    footer: {
        padding: theme.spacing.m,
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    }
});
