import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
    Alert,
    ActivityIndicator,
    Animated,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const AVATAR_PRESETS = [
    { id: 1, uri: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { id: 2, uri: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { id: 3, uri: 'https://randomuser.me/api/portraits/women/2.jpg' },
    { id: 4, uri: 'https://randomuser.me/api/portraits/men/2.jpg' },
    { id: 5, uri: 'https://randomuser.me/api/portraits/women/3.jpg' },
    { id: 6, uri: 'https://randomuser.me/api/portraits/men/3.jpg' },
];

const UploadProfilePhotoScreen = ({ navigation, route }) => {
    const insets = useSafeAreaInsets();
    const currentAvatar = route.params?.currentAvatar || 'https://randomuser.me/api/portraits/women/44.jpg';

    const [selectedImage, setSelectedImage] = useState(currentAvatar);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress] = useState(new Animated.Value(0));

    const handleTakePhoto = () => {
        // TODO: Implement camera capture
        Alert.alert(
            'Chụp ảnh',
            'Tính năng chụp ảnh từ camera sẽ được triển khai với expo-image-picker',
            [{ text: 'OK' }]
        );
    };

    const handleChooseFromGallery = () => {
        // TODO: Implement gallery picker
        Alert.alert(
            'Chọn từ thư viện',
            'Tính năng chọn ảnh từ thư viện sẽ được triển khai với expo-image-picker',
            [{ text: 'OK' }]
        );
    };

    const handleSelectPreset = (preset) => {
        setSelectedImage(preset.uri);
    };

    const handleRemovePhoto = () => {
        Alert.alert(
            'Xóa ảnh đại diện',
            'Bạn có chắc chắn muốn xóa ảnh đại diện hiện tại?',
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: () => {
                        setSelectedImage(null);
                    },
                },
            ]
        );
    };

    const handleSave = async () => {
        setIsUploading(true);

        // Simulate upload progress
        Animated.timing(uploadProgress, {
            toValue: 100,
            duration: 2000,
            useNativeDriver: false,
        }).start();

        // TODO: Implement actual upload
        setTimeout(() => {
            setIsUploading(false);
            uploadProgress.setValue(0);
            Alert.alert(
                'Thành công',
                'Ảnh đại diện của bạn đã được cập nhật!',
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack(),
                    },
                ]
            );
        }, 2000);
    };

    const renderUploadOption = (icon, label, onPress, color = COLORS.black) => (
        <TouchableOpacity style={styles.uploadOption} onPress={onPress}>
            <View style={[styles.uploadIconContainer, { backgroundColor: `${color}15` }]}>
                {typeof icon === 'string' ? (
                    <Ionicons name={icon} size={24} color={color} />
                ) : (
                    icon
                )}
            </View>
            <Text style={[styles.uploadOptionLabel, { color }]}>{label}</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.darkGray} />
        </TouchableOpacity>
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
                <Text style={styles.headerTitle}>Ảnh đại diện</Text>
                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSave}
                    disabled={isUploading}
                >
                    <Text style={[styles.saveButtonText, isUploading && styles.saveButtonDisabled]}>
                        Lưu
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Current Avatar Preview */}
                <View style={styles.previewSection}>
                    <View style={styles.avatarContainer}>
                        {selectedImage ? (
                            <Image
                                source={{ uri: selectedImage }}
                                style={styles.avatar}
                            />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <Ionicons name="person" size={60} color={COLORS.darkGray} />
                            </View>
                        )}
                        {isUploading && (
                            <View style={styles.uploadingOverlay}>
                                <ActivityIndicator size="large" color={COLORS.white} />
                            </View>
                        )}
                    </View>
                    <Text style={styles.previewHint}>
                        Nhấn vào các tùy chọn bên dưới để thay đổi ảnh
                    </Text>
                </View>

                {/* Upload Options */}
                <View style={styles.optionsSection}>
                    <Text style={styles.sectionTitle}>Tải ảnh lên</Text>
                    <View style={styles.optionsCard}>
                        {renderUploadOption(
                            'camera',
                            'Chụp ảnh mới',
                            handleTakePhoto,
                            COLORS.primary
                        )}
                        <View style={styles.optionDivider} />
                        {renderUploadOption(
                            'images',
                            'Chọn từ thư viện',
                            handleChooseFromGallery,
                            '#9C27B0'
                        )}
                        {selectedImage && (
                            <>
                                <View style={styles.optionDivider} />
                                {renderUploadOption(
                                    'trash',
                                    'Xóa ảnh đại diện',
                                    handleRemovePhoto,
                                    '#FF4444'
                                )}
                            </>
                        )}
                    </View>
                </View>

                {/* Preset Avatars */}
                <View style={styles.presetsSection}>
                    <Text style={styles.sectionTitle}>Ảnh có sẵn</Text>
                    <Text style={styles.sectionSubtitle}>
                        Chọn một ảnh đại diện từ bộ sưu tập của chúng tôi
                    </Text>
                    <View style={styles.presetsGrid}>
                        {AVATAR_PRESETS.map((preset) => (
                            <TouchableOpacity
                                key={preset.id}
                                style={[
                                    styles.presetItem,
                                    selectedImage === preset.uri && styles.presetItemSelected,
                                ]}
                                onPress={() => handleSelectPreset(preset)}
                            >
                                <Image
                                    source={{ uri: preset.uri }}
                                    style={styles.presetImage}
                                />
                                {selectedImage === preset.uri && (
                                    <View style={styles.presetCheckmark}>
                                        <Ionicons name="checkmark" size={16} color={COLORS.white} />
                                    </View>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Tips Section */}
                <View style={styles.tipsSection}>
                    <View style={styles.tipCard}>
                        <MaterialCommunityIcons
                            name="lightbulb-on-outline"
                            size={24}
                            color={COLORS.primary}
                        />
                        <View style={styles.tipContent}>
                            <Text style={styles.tipTitle}>Mẹo chụp ảnh đẹp</Text>
                            <Text style={styles.tipText}>
                                • Chọn ánh sáng tự nhiên{'\n'}
                                • Đặt máy ảnh ngang tầm mắt{'\n'}
                                • Sử dụng phông nền đơn giản{'\n'}
                                • Mỉm cười tự nhiên
                            </Text>
                        </View>
                    </View>
                </View>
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
    saveButton: {
        padding: SPACING.xs,
    },
    saveButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
    },
    saveButtonDisabled: {
        color: COLORS.darkGray,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: SPACING.xl,
    },
    previewSection: {
        alignItems: 'center',
        paddingVertical: SPACING.xl,
        backgroundColor: `${COLORS.primary}08`,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: SPACING.m,
    },
    avatar: {
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 4,
        borderColor: COLORS.primary,
    },
    avatarPlaceholder: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: COLORS.lightGray,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: COLORS.gray,
        borderStyle: 'dashed',
    },
    uploadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 70,
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewHint: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        textAlign: 'center',
    },
    optionsSection: {
        paddingHorizontal: SPACING.l,
        paddingTop: SPACING.l,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    sectionSubtitle: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: SPACING.m,
    },
    optionsCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        overflow: 'hidden',
    },
    uploadOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.m,
    },
    uploadIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    uploadOptionLabel: {
        flex: 1,
        fontSize: FONT_SIZE.medium,
        fontWeight: '500',
    },
    optionDivider: {
        height: 1,
        backgroundColor: COLORS.lightGray,
        marginLeft: 72,
    },
    presetsSection: {
        paddingHorizontal: SPACING.l,
        paddingTop: SPACING.xl,
    },
    presetsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -SPACING.xs,
    },
    presetItem: {
        width: '31%',
        aspectRatio: 1,
        margin: '1%',
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 3,
        borderColor: 'transparent',
    },
    presetItemSelected: {
        borderColor: COLORS.primary,
    },
    presetImage: {
        width: '100%',
        height: '100%',
    },
    presetCheckmark: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tipsSection: {
        paddingHorizontal: SPACING.l,
        paddingTop: SPACING.xl,
    },
    tipCard: {
        flexDirection: 'row',
        backgroundColor: `${COLORS.primary}10`,
        borderRadius: 16,
        padding: SPACING.m,
    },
    tipContent: {
        flex: 1,
        marginLeft: SPACING.m,
    },
    tipTitle: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    tipText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        lineHeight: 22,
    },
});

export default UploadProfilePhotoScreen;
