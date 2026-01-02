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
    Image,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const GROUP_ICONS = [
    { id: 'home', name: 'home', label: 'Gia đình' },
    { id: 'people', name: 'people', label: 'Bạn bè' },
    { id: 'business', name: 'business', label: 'Công ty' },
    { id: 'school', name: 'school', label: 'Trường học' },
    { id: 'restaurant', name: 'restaurant', label: 'Nhà hàng' },
    { id: 'fitness', name: 'fitness', label: 'Thể thao' },
];

const GROUP_COLORS = [
    '#4CAF50', // Green
    '#2196F3', // Blue
    '#9C27B0', // Purple
    '#FF5722', // Orange
    '#E91E63', // Pink
    '#00BCD4', // Cyan
    '#795548', // Brown
    '#607D8B', // Gray
];

const CreateGroupScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const [groupName, setGroupName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedIcon, setSelectedIcon] = useState(GROUP_ICONS[0]);
    const [selectedColor, setSelectedColor] = useState(GROUP_COLORS[0]);
    const [isCreating, setIsCreating] = useState(false);
    const [errors, setErrors] = useState({});

    const handleCreateGroup = async () => {
        const newErrors = {};

        if (!groupName.trim()) {
            newErrors.groupName = 'Vui lòng nhập tên nhóm';
        } else if (groupName.length < 3) {
            newErrors.groupName = 'Tên nhóm phải có ít nhất 3 ký tự';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setIsCreating(true);
            // TODO: Implement API call to create group
            setTimeout(() => {
                setIsCreating(false);
                Alert.alert(
                    'Thành công',
                    `Nhóm "${groupName}" đã được tạo thành công!`,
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

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + SPACING.s }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="close" size={24} color={COLORS.black} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Tạo nhóm mới</Text>
                <TouchableOpacity
                    style={[styles.createButton, !groupName.trim() && styles.createButtonDisabled]}
                    onPress={handleCreateGroup}
                    disabled={isCreating || !groupName.trim()}
                >
                    {isCreating ? (
                        <ActivityIndicator size="small" color={COLORS.primary} />
                    ) : (
                        <Text style={[styles.createButtonText, !groupName.trim() && styles.createButtonTextDisabled]}>
                            Tạo
                        </Text>
                    )}
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Group Preview */}
                <View style={styles.previewSection}>
                    <View style={[styles.groupPreview, { backgroundColor: `${selectedColor}20` }]}>
                        <View style={[styles.groupIconPreview, { backgroundColor: selectedColor }]}>
                            <Ionicons name={selectedIcon.name} size={32} color={COLORS.white} />
                        </View>
                        <Text style={styles.groupPreviewName}>
                            {groupName || 'Tên nhóm'}
                        </Text>
                        <Text style={styles.groupPreviewMembers}>1 thành viên</Text>
                    </View>
                </View>

                {/* Group Name */}
                <View style={styles.formSection}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Tên nhóm *</Text>
                        <TextInput
                            style={[styles.textInput, errors.groupName && styles.inputError]}
                            value={groupName}
                            onChangeText={(text) => {
                                setGroupName(text);
                                if (errors.groupName) {
                                    setErrors({ ...errors, groupName: null });
                                }
                            }}
                            placeholder="Nhập tên nhóm"
                            placeholderTextColor={COLORS.darkGray}
                            maxLength={50}
                        />
                        <View style={styles.inputFooter}>
                            {errors.groupName ? (
                                <Text style={styles.errorText}>{errors.groupName}</Text>
                            ) : (
                                <View />
                            )}
                            <Text style={styles.charCount}>{groupName.length}/50</Text>
                        </View>
                    </View>

                    {/* Description */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Mô tả (không bắt buộc)</Text>
                        <TextInput
                            style={[styles.textInput, styles.textArea]}
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Mô tả về nhóm của bạn..."
                            placeholderTextColor={COLORS.darkGray}
                            multiline
                            numberOfLines={3}
                            maxLength={200}
                            textAlignVertical="top"
                        />
                        <View style={styles.inputFooter}>
                            <View />
                            <Text style={styles.charCount}>{description.length}/200</Text>
                        </View>
                    </View>
                </View>

                {/* Icon Selection */}
                <View style={styles.selectionSection}>
                    <Text style={styles.sectionTitle}>Chọn biểu tượng</Text>
                    <View style={styles.iconsGrid}>
                        {GROUP_ICONS.map((icon) => (
                            <TouchableOpacity
                                key={icon.id}
                                style={[
                                    styles.iconItem,
                                    selectedIcon.id === icon.id && styles.iconItemSelected,
                                    selectedIcon.id === icon.id && { borderColor: selectedColor },
                                ]}
                                onPress={() => setSelectedIcon(icon)}
                            >
                                <View style={[
                                    styles.iconCircle,
                                    { backgroundColor: selectedIcon.id === icon.id ? selectedColor : COLORS.lightGray }
                                ]}>
                                    <Ionicons
                                        name={icon.name}
                                        size={24}
                                        color={selectedIcon.id === icon.id ? COLORS.white : COLORS.darkGray}
                                    />
                                </View>
                                <Text style={[
                                    styles.iconLabel,
                                    selectedIcon.id === icon.id && { color: selectedColor }
                                ]}>
                                    {icon.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Color Selection */}
                <View style={styles.selectionSection}>
                    <Text style={styles.sectionTitle}>Chọn màu sắc</Text>
                    <View style={styles.colorsRow}>
                        {GROUP_COLORS.map((color) => (
                            <TouchableOpacity
                                key={color}
                                style={[
                                    styles.colorItem,
                                    { backgroundColor: color },
                                    selectedColor === color && styles.colorItemSelected,
                                ]}
                                onPress={() => setSelectedColor(color)}
                            >
                                {selectedColor === color && (
                                    <Ionicons name="checkmark" size={20} color={COLORS.white} />
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Invite Members Tip */}
                <View style={styles.tipSection}>
                    <View style={styles.tipCard}>
                        <MaterialCommunityIcons
                            name="account-plus-outline"
                            size={24}
                            color={COLORS.primary}
                        />
                        <View style={styles.tipContent}>
                            <Text style={styles.tipTitle}>Mời thành viên</Text>
                            <Text style={styles.tipText}>
                                Sau khi tạo nhóm, bạn có thể mời bạn bè và người thân tham gia để cùng quản lý danh sách mua sắm.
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
    createButton: {
        padding: SPACING.xs,
    },
    createButtonDisabled: {
        opacity: 0.5,
    },
    createButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
    },
    createButtonTextDisabled: {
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
        backgroundColor: COLORS.background,
    },
    groupPreview: {
        alignItems: 'center',
        padding: SPACING.l,
        borderRadius: 20,
        minWidth: 200,
    },
    groupIconPreview: {
        width: 72,
        height: 72,
        borderRadius: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    groupPreviewName: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    groupPreviewMembers: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    formSection: {
        paddingHorizontal: SPACING.l,
        paddingTop: SPACING.l,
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
        borderRadius: 12,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        backgroundColor: COLORS.white,
    },
    textArea: {
        minHeight: 100,
        paddingTop: SPACING.m,
    },
    inputError: {
        borderColor: '#FF4444',
    },
    inputFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: SPACING.xs,
    },
    errorText: {
        fontSize: FONT_SIZE.small,
        color: '#FF4444',
    },
    charCount: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    selectionSection: {
        paddingHorizontal: SPACING.l,
        paddingTop: SPACING.m,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.m,
    },
    iconsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -SPACING.xs,
    },
    iconItem: {
        width: '33.33%',
        padding: SPACING.xs,
        alignItems: 'center',
    },
    iconItemSelected: {
        borderWidth: 0,
    },
    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    iconLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    colorsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    colorItem: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    colorItemSelected: {
        borderWidth: 3,
        borderColor: COLORS.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    tipSection: {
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
        lineHeight: 20,
    },
});

export default CreateGroupScreen;
