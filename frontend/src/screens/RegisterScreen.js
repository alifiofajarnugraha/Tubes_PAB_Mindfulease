import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';
import { AuthContext } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);

    const handleRegister = async () => {
        if (!username || !email || !password) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        const result = await register(username, email, password);
        if (result.success) {
            // Success alert
            Alert.alert('Success', 'Account created successfully!');
        } else {
            Alert.alert('Registration Failed', result.message || 'Error occurred');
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

                <Text style={styles.title}>Create your account</Text>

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
                            placeholder="Username"
                            placeholderTextColor="#9CA3AF"
                            value={username}
                            onChangeText={setUsername}
                        />
                        {username.length > 0 && (
                            <Ionicons name="checkmark" size={24} color={theme.colors.success} style={styles.inputIcon} />
                        )}
                    </View>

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
                    </View>

                    {/* Policy Checkbox Simulation */}
                    <View style={styles.policyContainer}>
                        <Text style={styles.policyText}>
                            I have read the <Text style={styles.link}>Privacy Policy</Text>
                        </Text>
                        <Ionicons name="checkbox-outline" size={24} color={theme.colors.textLight} />
                    </View>

                    <TouchableOpacity
                        style={styles.registerButton}
                        onPress={handleRegister}
                    >
                        <Text style={styles.registerButtonText}>GET STARTED</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>ALREADY HAVE AN ACCOUNT? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.link}>LOG IN</Text>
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
        paddingTop: 40,
    },
    title: {
        fontSize: 32,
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
        height: 55,
        justifyContent: 'center',
        paddingHorizontal: 20,
        position: 'relative',
    },
    input: {
        fontSize: 16,
        color: theme.colors.textDark,
        flex: 1,
        marginRight: 30,
    },
    inputIcon: {
        position: 'absolute',
        right: 20,
    },
    policyContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 5,
        marginBottom: 10,
    },
    policyText: {
        color: '#A1A4B2',
        fontSize: 14,
    },
    registerButton: {
        backgroundColor: theme.colors.primary, // Periwinkle
        height: 55,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        ...theme.shadows.medium,
    },
    registerButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 1,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 40,
        alignItems: 'center',
        marginBottom: 20,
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
