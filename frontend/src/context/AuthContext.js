import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser as loginAPI, registerUser as registerAPI } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for stored token on boot
        checkToken();
    }, []);

    const checkToken = async () => {
        try {
            const storedToken = await AsyncStorage.getItem('userToken');
            const storedUser = await AsyncStorage.getItem('userData');

            if (storedToken && storedUser) {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const result = await loginAPI(email, password);
            if (result.success) {
                setToken(result.token);
                setUser(result.user);
                await AsyncStorage.setItem('userToken', result.token);
                await AsyncStorage.setItem('userData', JSON.stringify(result.user));
                return { success: true };
            } else {
                return { success: false, message: result.message };
            }
        } catch (e) {
            return { success: false, message: e.message };
        }
    };

    const register = async (username, email, password) => {
        try {
            const result = await registerAPI(username, email, password);
            if (result.success && result.token) {
                // Auto login on success
                setToken(result.token);
                setUser(result.user);
                await AsyncStorage.setItem('userToken', result.token);
                await AsyncStorage.setItem('userData', JSON.stringify(result.user));
            }
            return result;
        } catch (e) {
            return { success: false, message: e.message };
        }
    };

    const logout = async () => {
        setUser(null);
        setToken(null);
        await AsyncStorage.removeItem('userToken');
        await AsyncStorage.removeItem('userData');
    };

    return (
        <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
