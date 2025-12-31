import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const SignUpScreen = ({ navigation }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [language, setLanguage] = useState('Tiếng Việt');
    const [timezone, setTimezone] = useState('(GMT+7) Ho Chi Minh');
    const [showPassword, setShowPassword] = useState(false);

    const handleCreateAccount = () => {
        navigation.navigate('VerifyEmail', { email });
    };

    const isFormValid = username && email && password;

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Back Button */}
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.black} />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.title}>Đăng ký</Text>
                    <Text style={styles.subtitle}>Tạo tài khoản mới</Text>
                </View>

                <View style={styles.form}>
                    {/* Username Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Username</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="person-outline" size={20} color={COLORS.darkGray} />
                            <TextInput
                                style={styles.input}
                                placeholder="Nhập username"
                                placeholderTextColor={COLORS.darkGray}
                                autoCapitalize="none"
                                value={username}
                                onChangeText={setUsername}
                            />
                        </View>
                    </View>

                    {/* Email Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Email</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="mail-outline" size={20} color={COLORS.darkGray} />
                            <TextInput
                                style={styles.input}
                                placeholder="example@email.com"
                                placeholderTextColor={COLORS.darkGray}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                    </View>

                    {/* Password Input */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Password</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="lock-closed-outline" size={20} color={COLORS.darkGray} />
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor={COLORS.darkGray}
                                secureTextEntry={!showPassword}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <Ionicons
                                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                                    size={20}
                                    color={COLORS.darkGray}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Language Selector */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Language</Text>
                        <TouchableOpacity style={styles.selectWrapper}>
                            <Ionicons name="language-outline" size={20} color={COLORS.darkGray} />
                            <Text style={styles.selectText}>{language}</Text>
                            <Ionicons name="chevron-down" size={20} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    </View>

                    {/* Timezone Selector */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabel}>Timezone</Text>
                        <TouchableOpacity style={styles.selectWrapper}>
                            <Ionicons name="time-outline" size={20} color={COLORS.darkGray} />
                            <Text style={styles.selectText}>{timezone}</Text>
                            <Ionicons name="chevron-down" size={20} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    </View>

                    {/* Create Account Button */}
                    <TouchableOpacity
                        style={[styles.createButton, !isFormValid && styles.createButtonDisabled]}
                        onPress={handleCreateAccount}
                        disabled={!isFormValid}
                    >
                        <Text style={styles.createButtonText}>Create Account</Text>
                    </TouchableOpacity>

                    {/* Login Link */}
                    <View style={styles.loginContainer}>
                        <Text style={styles.loginText}>Đã có tài khoản? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginLink}>Đăng nhập</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: SPACING.l,
        paddingBottom: SPACING.xl,
    },
    backButton: {
        marginTop: SPACING.xl,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.gray,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        marginTop: SPACING.l,
        marginBottom: SPACING.xl,
    },
    title: {
        fontSize: FONT_SIZE.xxlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    subtitle: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
    form: {
        flex: 1,
    },
    inputContainer: {
        marginBottom: SPACING.m,
    },
    inputLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: SPACING.s,
        fontWeight: '600',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 12,
        paddingHorizontal: SPACING.m,
        backgroundColor: COLORS.gray,
    },
    input: {
        flex: 1,
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.s,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    selectWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 12,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        backgroundColor: COLORS.gray,
    },
    selectText: {
        flex: 1,
        marginLeft: SPACING.s,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    createButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.m,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: SPACING.m,
        marginBottom: SPACING.l,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    createButtonDisabled: {
        opacity: 0.7,
    },
    createButtonText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.medium,
        fontWeight: 'bold',
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
    loginLink: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
});

export default SignUpScreen;
