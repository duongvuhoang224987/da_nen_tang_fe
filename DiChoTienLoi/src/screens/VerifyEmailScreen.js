import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const VerifyEmailScreen = ({ route, navigation }) => {
    const { email } = route.params || { email: 'example@email.com' };
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef([]);

    const handleCodeChange = (text, index) => {
        const newCode = [...code];
        newCode[index] = text;
        setCode(newCode);

        // Auto-focus next input
        if (text && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e, index) => {
        // Handle backspace
        if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = () => {
        const verificationCode = code.join('');
        console.log('Verification code:', verificationCode);
        // Navigate to main app after verification
        navigation.reset({
            index: 0,
            routes: [{ name: 'MainTabs' }],
        });
    };

    const handleResend = () => {
        console.log('Resend code to:', email);
    };

    const isCodeComplete = code.every(digit => digit !== '');

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={24} color={COLORS.black} />
            </TouchableOpacity>

            <View style={styles.content}>
                {/* Icon */}
                <View style={styles.iconContainer}>
                    <Ionicons name="mail-open-outline" size={60} color={COLORS.primary} />
                </View>

                {/* Header */}
                <Text style={styles.title}>Xác thực Email</Text>
                <Text style={styles.subtitle}>
                    Chúng tôi đã gửi mã xác thực đến{'\n'}
                    <Text style={styles.emailText}>{email}</Text>
                </Text>

                {/* Code Input */}
                <View style={styles.codeContainer}>
                    {code.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={ref => inputRefs.current[index] = ref}
                            style={[
                                styles.codeInput,
                                digit && styles.codeInputFilled
                            ]}
                            value={digit}
                            onChangeText={(text) => handleCodeChange(text.slice(-1), index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                            keyboardType="number-pad"
                            maxLength={1}
                            selectTextOnFocus
                        />
                    ))}
                </View>

                {/* Verify Button */}
                <TouchableOpacity
                    style={[styles.verifyButton, !isCodeComplete && styles.verifyButtonDisabled]}
                    onPress={handleVerify}
                    disabled={!isCodeComplete}
                >
                    <Text style={styles.verifyButtonText}>Xác thực</Text>
                </TouchableOpacity>

                {/* Resend */}
                <View style={styles.resendContainer}>
                    <Text style={styles.resendText}>Không nhận được mã? </Text>
                    <TouchableOpacity onPress={handleResend}>
                        <Text style={styles.resendLink}>Gửi lại</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
        paddingHorizontal: SPACING.l,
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
    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: SPACING.xl * 2,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: `${COLORS.primary}15`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.l,
    },
    title: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    subtitle: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: SPACING.xl,
    },
    emailText: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    codeContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: SPACING.xl,
    },
    codeInput: {
        width: 48,
        height: 56,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        borderRadius: 12,
        marginHorizontal: 6,
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        textAlign: 'center',
        color: COLORS.black,
        backgroundColor: COLORS.gray,
    },
    codeInputFilled: {
        borderColor: COLORS.primary,
        backgroundColor: `${COLORS.primary}10`,
    },
    verifyButton: {
        width: '100%',
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.m,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: SPACING.l,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    verifyButtonDisabled: {
        opacity: 0.7,
    },
    verifyButtonText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.medium,
        fontWeight: 'bold',
    },
    resendContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    resendText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
    resendLink: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
});

export default VerifyEmailScreen;
