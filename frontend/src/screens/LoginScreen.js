import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Mohon isi email dan password');
            return;
        }

        const result = await login(email, password);
        if (result.success) {
            Alert.alert('Berhasil', 'Login Berhasil! Selamat datang.');
        } else {
            Alert.alert('Login Gagal', result.message || 'Terjadi kesalahan');
        }
    };

    const SocialButton = ({ title, icon, color, textColor = '#FFF', border = false, onPress }) => (
        <TouchableOpacity
            style={[
                styles.socialButton,
                { backgroundColor: color },
                border && { borderWidth: 1, borderColor: '#EBEAEC' }
            ]}
            onPress={onPress}
        >
            <View style={{ position: 'absolute', left: 20 }}>
                <Ionicons name={icon} size={24} color={textColor} />
            </View>
            <Text style={[styles.socialButtonText, { color: textColor }]}>{title}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    {/* Back Button Placeholder - logic removed since it's the first screen usually, but kept for design match */}
                    <View style={styles.backButtonPlaceholder} />
                </View>

                <Text style={styles.title}>Welcome Back!</Text>

                <View style={styles.socialContainer}>
                    <SocialButton
                        title="CONTINUE WITH FACEBOOK"
                        icon="logo-facebook"
                        color="#7583CA"
                    />
                    <SocialButton
                        title="CONTINUE WITH GOOGLE"
                        icon="logo-google"
                        color="#FFF"
                        textColor={theme.colors.textDark}
                        border
                    />
                </View>

                <Text style={styles.orText}>OR LOG IN WITH EMAIL</Text>

                <View style={styles.formContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Email address"
                            placeholderTextColor="#9CA3AF"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                        {email.length > 0 && (
                            <Ionicons name="checkmark" size={24} color={theme.colors.success} style={styles.inputIcon} />
                        )}
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#9CA3AF"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                        {/* Usually an eye icon here, but keeping simple checkmark for consistency or none */}
                    </View>

                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={handleLogin}
                    >
                        <Text style={styles.loginButtonText}>LOG IN</Text>
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <Text style={styles.forgotPassword}>Forgot Password?</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>DON'T HAVE AN ACCOUNT? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                        <Text style={styles.link}>SIGN UP</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        padding: theme.spacing.l,
        flexGrow: 1,
        justifyContent: 'center',
    },
    header: {
        marginBottom: 20,
    },
    backButtonPlaceholder: {
        width: 40,
        height: 40,
    },
    title: {
        fontSize: 32, // Larger title per design
        fontWeight: 'bold',
        color: theme.colors.textDark,
        textAlign: 'center',
        marginBottom: 40,
        fontFamily: theme.typography.header.fontFamily,
    },
    socialContainer: {
        gap: 16,
        marginBottom: 40,
    },
    socialButton: {
        height: 55,
        borderRadius: 30, // Pill shape
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    socialButtonText: {
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: 1,
    },
    orText: {
        textAlign: 'center',
        color: '#A1A4B2',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 40,
    },
    formContainer: {
        gap: 16,
    },
    inputWrapper: {
        backgroundColor: '#F2F3F7', // Light grey input background
        borderRadius: 15,
        height: 55, // Taller inputs
        justifyContent: 'center',
        paddingHorizontal: 20,
        position: 'relative',
    },
    input: {
        fontSize: 16,
        color: theme.colors.textDark,
        flex: 1,
        marginRight: 30, // Space for icon
    },
    inputIcon: {
        position: 'absolute',
        right: 20,
    },
    loginButton: {
        backgroundColor: theme.colors.primary, // Periwinkle
        height: 55,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        ...theme.shadows.medium, // Nice shadow
    },
    loginButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },
    forgotPassword: {
        textAlign: 'center',
        color: theme.colors.textDark,
        marginTop: 10,
        fontSize: 14,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 40,
        alignItems: 'center',
    },
    footerText: {
        color: '#A1A4B2',
        fontSize: 14,
        fontWeight: '600',
    },
    link: {
        color: theme.colors.primary,
        fontWeight: 'bold',
        fontSize: 14,
    },
});
