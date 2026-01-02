import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    StatusBar,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const ChangePasswordScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const validatePassword = (password) => {
        const minLength = password.length >= 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

        return {
            minLength,
            hasUpperCase,
            hasLowerCase,
            hasNumber,
            hasSpecialChar,
            isValid: minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
        };
    };

    const passwordStrength = validatePassword(newPassword);

    const getPasswordStrengthLabel = () => {
        const { minLength, hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar } = passwordStrength;
        const count = [minLength, hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar].filter(Boolean).length;

        if (count === 0) return { label: '', color: COLORS.darkGray };
        if (count <= 2) return { label: 'Yếu', color: '#FF4444' };
        if (count <= 4) return { label: 'Trung bình', color: '#FFAA00' };
        return { label: 'Mạnh', color: '#00AA00' };
    };

    const strengthInfo = getPasswordStrengthLabel();

    const handleChangePassword = async () => {
        const newErrors = {};

        if (!currentPassword) {
            newErrors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại';
        }

        if (!newPassword) {
            newErrors.newPassword = 'Vui lòng nhập mật khẩu mới';
        } else if (!passwordStrength.isValid) {
            newErrors.newPassword = 'Mật khẩu không đủ mạnh';
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu mới';
        } else if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp';
        }

        if (currentPassword === newPassword && currentPassword) {
            newErrors.newPassword = 'Mật khẩu mới phải khác mật khẩu hiện tại';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setIsLoading(true);
            // TODO: Implement API call to change password
            setTimeout(() => {
                setIsLoading(false);
                Alert.alert(
                    'Thành công',
                    'Mật khẩu của bạn đã được thay đổi thành công!',
                    [
                        {
                            text: 'OK',
                            onPress: () => navigation.goBack(),
                        },
                    ]
                );
            }, 1500);
        }
    };

    const renderPasswordInput = (
        label,
        value,
        setValue,
        showPassword,
        setShowPassword,
        placeholder,
        error
    ) => (
        <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{label}</Text>
            <View style={[styles.inputContainer, error && styles.inputError]}>
                <TextInput
                    style={styles.textInput}
                    value={value}
                    onChangeText={(text) => {
                        setValue(text);
                        if (errors[label]) {
                            setErrors({ ...errors, [label]: null });
                        }
                    }}
                    placeholder={placeholder}
                    placeholderTextColor={COLORS.darkGray}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                />
                <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setShowPassword(!showPassword)}
                >
                    <Ionicons
                        name={showPassword ? 'eye-off' : 'eye'}
                        size={22}
                        color={COLORS.darkGray}
                    />
                </TouchableOpacity>
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );

    const renderStrengthIndicator = () => {
        if (!newPassword) return null;

        return (
            <View style={styles.strengthContainer}>
                <View style={styles.strengthBars}>
                    {[1, 2, 3, 4, 5].map((level) => {
                        const count = [
                            passwordStrength.minLength,
                            passwordStrength.hasUpperCase,
                            passwordStrength.hasLowerCase,
                            passwordStrength.hasNumber,
                            passwordStrength.hasSpecialChar,
                        ].filter(Boolean).length;

                        return (
                            <View
                                key={level}
                                style={[
                                    styles.strengthBar,
                                    {
                                        backgroundColor:
                                            level <= count ? strengthInfo.color : COLORS.lightGray,
                                    },
                                ]}
                            />
                        );
                    })}
                </View>
                <Text style={[styles.strengthLabel, { color: strengthInfo.color }]}>
                    {strengthInfo.label}
                </Text>
            </View>
        );
    };

    const renderRequirement = (label, isMet) => (
        <View style={styles.requirementRow}>
            <Ionicons
                name={isMet ? 'checkmark-circle' : 'ellipse-outline'}
                size={18}
                color={isMet ? '#00AA00' : COLORS.darkGray}
            />
            <Text style={[styles.requirementText, isMet && styles.requirementMet]}>
                {label}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + SPACING.s }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={COLORS.black} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Đổi mật khẩu</Text>
                <View style={styles.placeholder} />
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Lock Icon */}
                <View style={styles.iconSection}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="lock-closed" size={40} color={COLORS.primary} />
                    </View>
                    <Text style={styles.subtitle}>
                        Để bảo mật tài khoản, vui lòng không chia sẻ mật khẩu với người khác
                    </Text>
                </View>

                {/* Password Form */}
                <View style={styles.formSection}>
                    {renderPasswordInput(
                        'Mật khẩu hiện tại',
                        currentPassword,
                        setCurrentPassword,
                        showCurrentPassword,
                        setShowCurrentPassword,
                        'Nhập mật khẩu hiện tại',
                        errors.currentPassword
                    )}

                    {renderPasswordInput(
                        'Mật khẩu mới',
                        newPassword,
                        setNewPassword,
                        showNewPassword,
                        setShowNewPassword,
                        'Nhập mật khẩu mới',
                        errors.newPassword
                    )}

                    {renderStrengthIndicator()}

                    {/* Password Requirements */}
                    {newPassword && (
                        <View style={styles.requirementsContainer}>
                            <Text style={styles.requirementsTitle}>Yêu cầu mật khẩu:</Text>
                            {renderRequirement('Ít nhất 8 ký tự', passwordStrength.minLength)}
                            {renderRequirement('Có chữ hoa (A-Z)', passwordStrength.hasUpperCase)}
                            {renderRequirement('Có chữ thường (a-z)', passwordStrength.hasLowerCase)}
                            {renderRequirement('Có số (0-9)', passwordStrength.hasNumber)}
                            {renderRequirement('Có ký tự đặc biệt (!@#$...)', passwordStrength.hasSpecialChar)}
                        </View>
                    )}

                    {renderPasswordInput(
                        'Xác nhận mật khẩu mới',
                        confirmPassword,
                        setConfirmPassword,
                        showConfirmPassword,
                        setShowConfirmPassword,
                        'Nhập lại mật khẩu mới',
                        errors.confirmPassword
                    )}
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                    style={[
                        styles.submitButton,
                        (!currentPassword || !newPassword || !confirmPassword) && styles.submitButtonDisabled,
                    ]}
                    onPress={handleChangePassword}
                    disabled={isLoading || !currentPassword || !newPassword || !confirmPassword}
                >
                    {isLoading ? (
                        <ActivityIndicator color={COLORS.white} />
                    ) : (
                        <Text style={styles.submitButtonText}>Đổi mật khẩu</Text>
                    )}
                </TouchableOpacity>

                {/* Forgot Password Link */}
                <TouchableOpacity style={styles.forgotPasswordLink}>
                    <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.m,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    backButton: {
        padding: SPACING.xs,
    },
    headerTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
    },
    placeholder: {
        width: 40,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: SPACING.xl,
    },
    iconSection: {
        alignItems: 'center',
        paddingVertical: SPACING.xl,
        paddingHorizontal: SPACING.xl,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: `${COLORS.primary}15`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    subtitle: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        textAlign: 'center',
        lineHeight: 20,
    },
    formSection: {
        paddingHorizontal: SPACING.l,
    },
    inputGroup: {
        marginBottom: SPACING.l,
    },
    inputLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: SPACING.s,
        fontWeight: '500',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 12,
        backgroundColor: COLORS.white,
    },
    inputError: {
        borderColor: '#FF4444',
    },
    textInput: {
        flex: 1,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    eyeButton: {
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
    },
    errorText: {
        fontSize: FONT_SIZE.small,
        color: '#FF4444',
        marginTop: SPACING.xs,
    },
    strengthContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -SPACING.s,
        marginBottom: SPACING.m,
    },
    strengthBars: {
        flexDirection: 'row',
        flex: 1,
        marginRight: SPACING.m,
    },
    strengthBar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
        marginHorizontal: 2,
    },
    strengthLabel: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
    },
    requirementsContainer: {
        backgroundColor: `${COLORS.primary}08`,
        borderRadius: 12,
        padding: SPACING.m,
        marginBottom: SPACING.l,
    },
    requirementsTitle: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    requirementRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },
    requirementText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginLeft: SPACING.s,
    },
    requirementMet: {
        color: '#00AA00',
    },
    submitButton: {
        backgroundColor: COLORS.primary,
        marginHorizontal: SPACING.l,
        marginTop: SPACING.m,
        paddingVertical: SPACING.m,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    submitButtonDisabled: {
        backgroundColor: COLORS.darkGray,
        shadowOpacity: 0,
        elevation: 0,
    },
    submitButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.white,
    },
    forgotPasswordLink: {
        alignItems: 'center',
        marginTop: SPACING.l,
    },
    forgotPasswordText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.primary,
        fontWeight: '500',
    },
});

export default ChangePasswordScreen;
