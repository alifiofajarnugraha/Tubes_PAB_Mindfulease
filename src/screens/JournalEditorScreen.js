import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { v4 as uuidv4 } from 'uuid';
import { theme } from '../utils/theme';
import { Button } from '../components/Button';
import { saveJournal, deleteJournal } from '../utils/storage';

export default function JournalEditorScreen({ route, navigation }) {
    const existingJournal = route.params?.journal;

    const [title, setTitle] = useState(existingJournal?.title || '');
    const [content, setContent] = useState(existingJournal?.content || '');
    const [mood, setMood] = useState(existingJournal?.mood || '');

    // Custom generated ID if not existing, but imports might fail if uuid polyfill not setup.
    // Expo usually handles uuid well, but requires 'react-native-get-random-values' polyfill sometimes.
    // For safety without extra install and config steps, I'll use a simple timestamp-based random id.
    const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const handleSave = async () => {
        if (!content.trim()) {
            Alert.alert("Error", "Konten jurnal tidak boleh kosong.");
            return;
        }

        const journalData = {
            id: existingJournal?.id || generateId(),
            title: title.trim() || 'Tanpa Judul',
            content: content,
            mood: mood, // Optional
            date: existingJournal?.date || new Date().toISOString(),
            lastEdited: new Date().toISOString(),
        };

        await saveJournal(journalData);
        navigation.goBack();
    };

    const handleDelete = async () => {
        Alert.alert(
            "Hapus Jurnal",
            "Apakah Anda yakin ingin menghapus jurnal ini?",
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Hapus",
                    style: "destructive",
                    onPress: async () => {
                        if (existingJournal) {
                            await deleteJournal(existingJournal.id);
                        }
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Button
                    title="Batal"
                    variant="secondary"
                    onPress={() => navigation.goBack()}
                    style={styles.headerBtn}
                    textStyle={{ fontSize: 14 }}
                />
                <Text style={styles.screenTitle}>
                    {existingJournal ? 'Edit Jurnal' : 'Jurnal Baru'}
                </Text>
                <Button
                    title="Simpan"
                    onPress={handleSave}
                    style={styles.headerBtn}
                    textStyle={{ fontSize: 14 }}
                />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <TextInput
                    style={styles.titleInput}
                    placeholder="Judul"
                    placeholderTextColor={theme.colors.textLight}
                    value={title}
                    onChangeText={setTitle}
                />

                {/* Simple Mood Selector Placeholder */}
                <View style={styles.moodSelector}>
                    {['🙂', '😐', '😔', '😣', '😡', '😴'].map(m => (
                        <Text
                            key={m}
                            style={[styles.moodEmoji, mood === m && styles.selectedMood]}
                            onPress={() => setMood(m)}
                        >
                            {m}
                        </Text>
                    ))}
                </View>

                <TextInput
                    style={styles.contentInput}
                    placeholder="Tuliskan pikiranmu..."
                    placeholderTextColor={theme.colors.textLight}
                    value={content}
                    onChangeText={setContent}
                    multiline
                    textAlignVertical="top"
                />

                {existingJournal && (
                    <Button
                        title="Hapus Jurnal"
                        onPress={handleDelete}
                        style={styles.deleteBtn}
                        variant="secondary"
                    />
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    screenTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.textDark,
    },
    headerBtn: {
        minWidth: 70,
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    content: {
        padding: theme.spacing.m,
    },
    titleInput: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.textDark,
        marginBottom: theme.spacing.m,
    },
    moodSelector: {
        flexDirection: 'row',
        marginBottom: theme.spacing.m,
    },
    moodEmoji: {
        fontSize: 28,
        marginRight: 16,
        opacity: 0.5,
    },
    selectedMood: {
        opacity: 1,
        transform: [{ scale: 1.2 }],
    },
    contentInput: {
        fontSize: 16,
        color: theme.colors.textDark,
        minHeight: 200,
    },
    deleteBtn: {
        marginTop: theme.spacing.xl,
        borderColor: theme.colors.error,
    },
});
