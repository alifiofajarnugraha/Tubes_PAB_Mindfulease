import { Platform } from 'react-native';

// GANTI "192.168.1.22" JIKA IP BERUBAH (IP Laptop/PC Anda)
// - Emulator Android (bawaan): 'http://10.0.2.2:3000'
// - Device Fisik / LAN: 'http://192.168.1.22:3000'
let API_URL = 'http://192.168.1.22:3000';

// Konfigurasi otomatis untuk Browser (Web)
if (Platform.OS === 'web') {
    API_URL = 'http://localhost:3000';
}

// Helper function with timeout
const fetchWithTimeout = async (resource, options = {}) => {
    const { timeout = 5000 } = options;

    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(resource, {
            ...options,
            signal: controller.signal
        });
        clearTimeout(id);
        return response;
    } catch (error) {
        clearTimeout(id);
        throw error;
    }
};

// --- STATUS CHECK ---
export const checkServerStatus = async () => {
    try {
        const response = await fetchWithTimeout(`${API_URL}/api/status`);
        return await response.json();
    } catch (error) {
        console.warn("Backend check failed:", error.message);
        return null;
    }
};

// --- AUTH ---
export const loginUser = async (email, password) => {
    try {
        const response = await fetchWithTimeout(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        return await response.json();
    } catch (error) {
        console.error("Login Error:", error.message);
        return { success: false, message: error.message };
    }
};

export const registerUser = async (username, email, password) => {
    try {
        const response = await fetchWithTimeout(`${API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password }),
        });
        return await response.json();
    } catch (error) {
        console.error("Register Error:", error.message);
        return { success: false, message: error.message };
    }
};

// --- JOURNALS ---
// NOTE: For now we don't pass token in headers here because AuthContext handles the logic, 
// BUT we should update this if we want to support token-based requests.
// For now, let's assume global fetch or we pass token as arg.
// Actually, with the new protected backend, we MUST pass the token.
// So I will update these functions to accept a token or rely on stored token?
// Better: Update api.js to retrieve token from AsyncStorage if not passed?
// Since `api.js` is pure functions, I should probably pass token as arg or handle it.
// To keep it simple for now, I will NOT protect the GET routes in backend (I left them public in previous step except POST Journal).
// Wait, I protected POST Journal. So `saveJournalToDB` needs a token.
// I will import AsyncStorage to get the token.

import AsyncStorage from '@react-native-async-storage/async-storage';

const getAuthHeaders = async () => {
    const token = await AsyncStorage.getItem('userToken');
    return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

export const getJournalsFromDB = async () => {
    try {
        const headers = await getAuthHeaders();
        const response = await fetchWithTimeout(`${API_URL}/api/journals`, {
            headers: headers
        });

        if (!response.ok) {
            console.warn(`getJournalsFromDB failed with status: ${response.status}`);
            // If 401/403, it might mean token expired or invalid
            return [];
        }

        const result = await response.json();
        return result.data;
    } catch (error) {
        console.error("Failed to fetch journals:", error.message);
        return [];
    }
};

export const saveJournalToDB = async (journalData) => {
    try {
        const headers = await getAuthHeaders();
        console.log("Sending journal to:", `${API_URL}/api/journals`);
        const response = await fetchWithTimeout(`${API_URL}/api/journals`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(journalData),
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Failed to save journal:", error.message);
        return { success: false, error: error.message };
    }
};

export const deleteJournalFromDB = async (journalId) => {
    try {
        const headers = await getAuthHeaders();
        const response = await fetchWithTimeout(`${API_URL}/api/journals/${journalId}`, {
            method: 'DELETE',
            headers: headers
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Failed to delete journal:", error.message);
        return { success: false, error: error.message };
    }
};

// --- MOODS ---
export const getMoodsFromDB = async () => {
    try {
        const headers = await getAuthHeaders();
        const response = await fetchWithTimeout(`${API_URL}/api/moods`, { headers });

        if (!response.ok) return [];

        const result = await response.json();
        return result.data;
    } catch (error) {
        console.error("Failed to fetch moods:", error.message);
        return [];
    }
};

export const saveMoodToDB = async (moodData) => {
    try {
        const headers = await getAuthHeaders();
        const response = await fetchWithTimeout(`${API_URL}/api/moods`, {
            method: 'POST',
            headers: headers, // Now includes Token
            body: JSON.stringify(moodData),
        });
        return await response.json();
    } catch (error) {
        console.error("Failed to save mood:", error.message);
        return { success: false, error: error.message };
    }
};
