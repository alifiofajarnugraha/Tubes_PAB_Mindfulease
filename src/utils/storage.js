import AsyncStorage from '@react-native-async-storage/async-storage';

const JOURNALS_KEY = '@mindfulease_journals';
const MOODS_KEY = '@mindfulease_moods';

export const getJournals = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(JOURNALS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error("Error reading journals", e);
        return [];
    }
};

export const saveJournal = async (journal) => {
    try {
        const existing = await getJournals();
        // Check if update
        const index = existing.findIndex(j => j.id === journal.id);
        let newJournals;
        if (index >= 0) {
            newJournals = [...existing];
            newJournals[index] = journal;
        } else {
            newJournals = [journal, ...existing];
        }
        await AsyncStorage.setItem(JOURNALS_KEY, JSON.stringify(newJournals));
    } catch (e) {
        console.error("Error saving journal", e);
    }
};

export const deleteJournal = async (id) => {
    try {
        const existing = await getJournals();
        const newJournals = existing.filter(j => j.id !== id);
        await AsyncStorage.setItem(JOURNALS_KEY, JSON.stringify(newJournals));
    } catch (e) {
        console.error("Error deleting journal", e);
    }
};

export const getMoods = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(MOODS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error("Error reading moods", e);
        return [];
    }
};

export const saveMood = async (moodData) => {
    try {
        const existing = await getMoods();
        const newMoods = [moodData, ...existing];
        await AsyncStorage.setItem(MOODS_KEY, JSON.stringify(newMoods));
    } catch (e) {
        console.error("Error saving mood", e);
    }
};
