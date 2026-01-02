import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    TextInput,
    ScrollView,
    StatusBar,
    Modal,
    FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const LANGUAGES = [
    { id: 'en', label: 'English' },
    { id: 'vi', label: 'Tiếng Việt' },
    { id: 'zh', label: '中文' },
    { id: 'ja', label: '日本語' },
    { id: 'ko', label: '한국어' },
];

const TIMEZONES = [
    { id: 'utc-5', label: 'UTC-5 (Eastern)' },
    { id: 'utc-6', label: 'UTC-6 (Central)' },
    { id: 'utc-7', label: 'UTC-7 (Mountain)' },
    { id: 'utc-8', label: 'UTC-8 (Pacific)' },
    { id: 'utc+7', label: 'UTC+7 (Vietnam)' },
    { id: 'utc+8', label: 'UTC+8 (Singapore)' },
    { id: 'utc+9', label: 'UTC+9 (Japan)' },
];

const EditProfileScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    // Form state
    const [username, setUsername] = useState('Sarah Johnson');
    const [email, setEmail] = useState('sarah.j@email.com');
    const [language, setLanguage] = useState(LANGUAGES[0]);
    const [timezone, setTimezone] = useState(TIMEZONES[0]);
    const [avatar, setAvatar] = useState('https://randomuser.me/api/portraits/women/44.jpg');

    // Modal state
    const [languageModalVisible, setLanguageModalVisible] = useState(false);
    const [timezoneModalVisible, setTimezoneModalVisible] = useState(false);

    const handleSave = () => {
        // TODO: Save profile changes
        navigation.goBack();
    };

    const handleChangePhoto = () => {
        navigation.navigate('UploadProfilePhoto', { currentAvatar: avatar });
    };

    const handleChangePassword = () => {
        navigation.navigate('ChangePassword');
    };

    const renderDropdownModal = (visible, setVisible, options, selectedValue, onSelect, title) => (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setVisible(false)}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                activeOpacity={1}
                onPress={() => setVisible(false)}
            >
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>{title}</Text>
                    <FlatList
                        data={options}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[
                                    styles.modalOption,
                                    selectedValue.id === item.id && styles.modalOptionSelected
                                ]}
                                onPress={() => {
                                    onSelect(item);
                                    setVisible(false);
                                }}
                            >
                                <Text style={[
                                    styles.modalOptionText,
                                    selectedValue.id === item.id && styles.modalOptionTextSelected
                                ]}>
                                    {item.label}
                                </Text>
                                {selectedValue.id === item.id && (
                                    <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                                )}
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </TouchableOpacity>
        </Modal>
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
                <Text style={styles.headerTitle}>Edit Profile</Text>
                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSave}
                >
                    <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: avatar }}
                            style={styles.avatar}
                        />
                        <TouchableOpacity
                            style={styles.cameraButton}
                            onPress={handleChangePhoto}
                        >
                            <Ionicons name="camera" size={16} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={handleChangePhoto}>
                        <Text style={styles.changePhotoText}>Change Photo</Text>
                    </TouchableOpacity>
                </View>

                {/* Form Fields */}
                <View style={styles.formSection}>
                    {/* Username */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Username</Text>
                        <TextInput
                            style={styles.textInput}
                            value={username}
                            onChangeText={setUsername}
                            placeholder="Enter username"
                            placeholderTextColor={COLORS.darkGray}
                        />
                    </View>

                    {/* Email */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Email</Text>
                        <TextInput
                            style={[styles.textInput, styles.emailInput]}
                            value={email}
                            onChangeText={setEmail}
                            placeholder="Enter email"
                            placeholderTextColor={COLORS.darkGray}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Language Dropdown */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Language</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => setLanguageModalVisible(true)}
                        >
                            <Text style={styles.dropdownText}>{language.label}</Text>
                            <Ionicons name="chevron-down" size={20} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    </View>

                    {/* Timezone Dropdown */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Timezone</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => setTimezoneModalVisible(true)}
                        >
                            <Text style={styles.dropdownText}>{timezone.label}</Text>
                            <Ionicons name="chevron-down" size={20} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    </View>

                    {/* Change Password */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Bảo mật</Text>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={handleChangePassword}
                        >
                            <View style={styles.actionButtonContent}>
                                <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} />
                                <Text style={styles.actionButtonText}>Đổi mật khẩu</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* Modals */}
            {renderDropdownModal(
                languageModalVisible,
                setLanguageModalVisible,
                LANGUAGES,
                language,
                setLanguage,
                'Select Language'
            )}
            {renderDropdownModal(
                timezoneModalVisible,
                setTimezoneModalVisible,
                TIMEZONES,
                timezone,
                setTimezone,
                'Select Timezone'
            )}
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
    saveButton: {
        padding: SPACING.xs,
    },
    saveButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: SPACING.xl,
    },
    avatarSection: {
        alignItems: 'center',
        paddingVertical: SPACING.xl,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: SPACING.s,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: COLORS.primary,
    },
    cameraButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: COLORS.primary,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    changePhotoText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: SPACING.xs,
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
    textInput: {
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 8,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        backgroundColor: COLORS.white,
    },
    emailInput: {
        backgroundColor: COLORS.gray,
    },
    dropdown: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 8,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        backgroundColor: COLORS.white,
    },
    dropdownText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        width: '80%',
        maxHeight: '60%',
        padding: SPACING.m,
    },
    modalTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
        textAlign: 'center',
        marginBottom: SPACING.m,
        paddingBottom: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    modalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.s,
        borderRadius: 8,
    },
    modalOptionSelected: {
        backgroundColor: `${COLORS.primary}15`,
    },
    modalOptionText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    modalOptionTextSelected: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 12,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        backgroundColor: COLORS.white,
    },
    actionButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButtonText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        marginLeft: SPACING.s,
        fontWeight: '500',
    },
});

export default EditProfileScreen;
