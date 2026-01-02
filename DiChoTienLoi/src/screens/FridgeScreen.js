import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    StatusBar,
    TextInput,
    Modal,
    Alert,
    ScrollView,
    useWindowDimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

// Food categories with icons
const FOOD_CATEGORIES = [
    { id: 'vegetables', label: 'Rau củ', icon: 'leaf', color: '#4CAF50' },
    { id: 'fruits', label: 'Trái cây', icon: 'nutrition', color: '#FF9800' },
    { id: 'dairy', label: 'Sữa', icon: 'water', color: '#2196F3' },
    { id: 'meat', label: 'Thịt', icon: 'restaurant', color: '#F44336' },
    { id: 'bakery', label: 'Bánh mì', icon: 'pizza', color: '#795548' },
    { id: 'drinks', label: 'Đồ uống', icon: 'wine', color: '#9C27B0' },
    { id: 'other', label: 'Khác', icon: 'cube', color: '#607D8B' },
];

// Mock food items (without images)
const MOCK_FOOD_ITEMS = [
    {
        id: '1',
        name: 'Cà chua',
        quantity: 2,
        unit: 'kg',
        category: 'vegetables',
        expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        addedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
        id: '2',
        name: 'Sữa tươi',
        quantity: 1,
        unit: 'L',
        category: 'dairy',
        expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        addedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
        id: '3',
        name: 'Chuối',
        quantity: 6,
        unit: 'quả',
        category: 'fruits',
        expiryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        addedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
        id: '4',
        name: 'Bánh mì',
        quantity: 1,
        unit: 'ổ',
        category: 'bakery',
        expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        addedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
];

const FridgeScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    const cardWidth = (width - SPACING.m * 3) / 2;

    const [foodItems, setFoodItems] = useState(MOCK_FOOD_ITEMS);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showOptionsMenu, setShowOptionsMenu] = useState(null);

    // Form state for add/edit
    const [formData, setFormData] = useState({
        name: '',
        quantity: '',
        unit: 'kg',
        category: 'vegetables',
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    const [isEditing, setIsEditing] = useState(false);

    const filteredItems = foodItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getDaysUntilExpiry = (expiryDate) => {
        const now = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const getExpiryStatus = (expiryDate) => {
        const days = getDaysUntilExpiry(expiryDate);
        if (days < 0) {
            return { text: 'Đã hết hạn', color: '#FF4444' };
        } else if (days === 0) {
            return { text: 'Hết hạn hôm nay', color: '#FF9800' };
        } else if (days === 1) {
            return { text: '1 ngày còn lại', color: '#FF9800' };
        } else if (days <= 3) {
            return { text: `${days} ngày còn lại`, color: '#FF9800' };
        } else {
            return { text: `${days} ngày còn lại`, color: COLORS.primary };
        }
    };

    const getCategoryInfo = (categoryId) => {
        return FOOD_CATEGORIES.find(c => c.id === categoryId) || FOOD_CATEGORIES[6];
    };

    const handleAddItem = () => {
        setIsEditing(false);
        setFormData({
            name: '',
            quantity: '',
            unit: 'kg',
            category: 'vegetables',
            expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });
        setShowAddModal(true);
    };

    const handleEditItem = (item) => {
        setIsEditing(true);
        setSelectedItem(item);
        setFormData({
            name: item.name,
            quantity: item.quantity.toString(),
            unit: item.unit,
            category: item.category,
            expiryDate: new Date(item.expiryDate),
        });
        setShowOptionsMenu(null);
        setShowAddModal(true);
    };

    const handleDeleteItem = (item) => {
        Alert.alert(
            'Xác nhận xóa',
            `Bạn có chắc chắn muốn xóa "${item.name}" khỏi tủ lạnh?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: () => {
                        setFoodItems(foodItems.filter(f => f.id !== item.id));
                        setShowOptionsMenu(null);
                        setShowDetailModal(false);
                    },
                },
            ]
        );
    };

    const handleSaveItem = () => {
        if (!formData.name.trim() || !formData.quantity) {
            Alert.alert('Lỗi', 'Vui lòng nhập tên và số lượng.');
            return;
        }

        if (isEditing && selectedItem) {
            setFoodItems(foodItems.map(item =>
                item.id === selectedItem.id
                    ? {
                        ...item,
                        name: formData.name,
                        quantity: parseFloat(formData.quantity),
                        unit: formData.unit,
                        category: formData.category,
                        expiryDate: formData.expiryDate,
                    }
                    : item
            ));
        } else {
            const newItem = {
                id: Date.now().toString(),
                name: formData.name,
                quantity: parseFloat(formData.quantity),
                unit: formData.unit,
                category: formData.category,
                expiryDate: formData.expiryDate,
                addedDate: new Date(),
            };
            setFoodItems([...foodItems, newItem]);
        }
        setShowAddModal(false);
    };

    const handleViewDetail = (item) => {
        setSelectedItem(item);
        setShowDetailModal(true);
        setShowOptionsMenu(null);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const renderFoodItem = ({ item, index }) => {
        const expiryStatus = getExpiryStatus(item.expiryDate);
        const category = getCategoryInfo(item.category);

        return (
            <TouchableOpacity
                style={[styles.foodCard, { width: cardWidth }]}
                onPress={() => handleViewDetail(item)}
                activeOpacity={0.7}
            >
                {/* Icon Container instead of Image */}
                <View style={[styles.foodIconContainer, { backgroundColor: `${category.color}15` }]}>
                    <Ionicons name={category.icon} size={48} color={category.color} />
                </View>

                <View style={styles.foodInfo}>
                    <Text style={styles.foodName} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.foodQuantity}>{item.quantity} {item.unit}</Text>
                    <View style={styles.expiryRow}>
                        <Text style={[styles.expiryText, { color: expiryStatus.color }]}>
                            {expiryStatus.text}
                        </Text>
                        <TouchableOpacity
                            style={styles.moreButton}
                            onPress={(e) => {
                                e.stopPropagation();
                                setShowOptionsMenu(showOptionsMenu === item.id ? null : item.id);
                            }}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <MaterialCommunityIcons
                                name="dots-vertical"
                                size={18}
                                color={COLORS.darkGray}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Options Menu */}
                {showOptionsMenu === item.id && (
                    <View style={styles.optionsMenu}>
                        <TouchableOpacity
                            style={styles.optionItem}
                            onPress={() => handleViewDetail(item)}
                        >
                            <Ionicons name="eye-outline" size={16} color={COLORS.black} />
                            <Text style={styles.optionText}>Xem chi tiết</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.optionItem}
                            onPress={() => handleEditItem(item)}
                        >
                            <Ionicons name="create-outline" size={16} color={COLORS.primary} />
                            <Text style={[styles.optionText, { color: COLORS.primary }]}>Chỉnh sửa</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.optionItem}
                            onPress={() => handleDeleteItem(item)}
                        >
                            <Ionicons name="trash-outline" size={16} color="#FF4444" />
                            <Text style={[styles.optionText, { color: '#FF4444' }]}>Xóa</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </TouchableOpacity>
        );
    };

    const renderDetailModal = () => {
        if (!selectedItem) return null;
        const expiryStatus = getExpiryStatus(selectedItem.expiryDate);
        const category = getCategoryInfo(selectedItem.category);

        return (
            <Modal
                visible={showDetailModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowDetailModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.detailModalContent}>
                        <TouchableOpacity
                            style={styles.modalCloseButton}
                            onPress={() => setShowDetailModal(false)}
                        >
                            <Ionicons name="close" size={24} color={COLORS.black} />
                        </TouchableOpacity>

                        {/* Icon instead of image */}
                        <View style={[styles.detailIconContainer, { backgroundColor: `${category.color}15` }]}>
                            <Ionicons name={category.icon} size={64} color={category.color} />
                        </View>

                        <Text style={styles.detailName}>{selectedItem.name}</Text>

                        <View style={styles.detailRow}>
                            <View style={styles.detailItem}>
                                <View style={[styles.detailIcon, { backgroundColor: `${COLORS.primary}15` }]}>
                                    <Ionicons name="cube-outline" size={20} color={COLORS.primary} />
                                </View>
                                <Text style={styles.detailLabel}>Số lượng</Text>
                                <Text style={styles.detailValue}>
                                    {selectedItem.quantity} {selectedItem.unit}
                                </Text>
                            </View>
                            <View style={styles.detailItem}>
                                <View style={[styles.detailIcon, { backgroundColor: `${category.color}15` }]}>
                                    <Ionicons name={category.icon} size={20} color={category.color} />
                                </View>
                                <Text style={styles.detailLabel}>Phân loại</Text>
                                <Text style={styles.detailValue}>{category.label}</Text>
                            </View>
                        </View>

                        <View style={styles.detailRow}>
                            <View style={styles.detailItem}>
                                <View style={[styles.detailIcon, { backgroundColor: `${expiryStatus.color}15` }]}>
                                    <Ionicons name="calendar-outline" size={20} color={expiryStatus.color} />
                                </View>
                                <Text style={styles.detailLabel}>Hạn sử dụng</Text>
                                <Text style={[styles.detailValue, { color: expiryStatus.color }]}>
                                    {formatDate(selectedItem.expiryDate)}
                                </Text>
                            </View>
                            <View style={styles.detailItem}>
                                <View style={[styles.detailIcon, { backgroundColor: `${COLORS.darkGray}15` }]}>
                                    <Ionicons name="time-outline" size={20} color={COLORS.darkGray} />
                                </View>
                                <Text style={styles.detailLabel}>Ngày thêm</Text>
                                <Text style={styles.detailValue}>
                                    {formatDate(selectedItem.addedDate)}
                                </Text>
                            </View>
                        </View>

                        <View style={[styles.expiryBanner, { backgroundColor: `${expiryStatus.color}15` }]}>
                            <Ionicons name="alert-circle" size={20} color={expiryStatus.color} />
                            <Text style={[styles.expiryBannerText, { color: expiryStatus.color }]}>
                                {expiryStatus.text}
                            </Text>
                        </View>

                        <View style={styles.detailActions}>
                            <TouchableOpacity
                                style={[styles.detailButton, styles.editButton]}
                                onPress={() => {
                                    setShowDetailModal(false);
                                    handleEditItem(selectedItem);
                                }}
                            >
                                <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                                <Text style={styles.editButtonText}>Chỉnh sửa</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.detailButton, styles.deleteButton]}
                                onPress={() => handleDeleteItem(selectedItem)}
                            >
                                <Ionicons name="trash-outline" size={20} color="#FF4444" />
                                <Text style={styles.deleteButtonText}>Xóa</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    };

    const renderAddEditModal = () => (
        <Modal
            visible={showAddModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowAddModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.addModalContent}>
                    <View style={styles.addModalHeader}>
                        <TouchableOpacity onPress={() => setShowAddModal(false)}>
                            <Ionicons name="close" size={24} color={COLORS.black} />
                        </TouchableOpacity>
                        <Text style={styles.addModalTitle}>
                            {isEditing ? 'Cập nhật thực phẩm' : 'Thêm thực phẩm'}
                        </Text>
                        <TouchableOpacity onPress={handleSaveItem}>
                            <Text style={styles.saveButtonText}>Lưu</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        style={styles.addModalBody}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        {/* Name Input */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Tên thực phẩm *</Text>
                            <TextInput
                                style={styles.formInput}
                                value={formData.name}
                                onChangeText={(text) => setFormData({ ...formData, name: text })}
                                placeholder="VD: Cà chua, Sữa tươi..."
                                placeholderTextColor={COLORS.darkGray}
                            />
                        </View>

                        {/* Quantity */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Số lượng *</Text>
                            <TextInput
                                style={styles.formInput}
                                value={formData.quantity}
                                onChangeText={(text) => setFormData({ ...formData, quantity: text })}
                                placeholder="0"
                                placeholderTextColor={COLORS.darkGray}
                                keyboardType="decimal-pad"
                            />
                        </View>

                        {/* Unit */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Đơn vị</Text>
                            <View style={styles.unitSelector}>
                                {['kg', 'g', 'L', 'ml', 'quả', 'cái', 'ổ'].map((unit) => (
                                    <TouchableOpacity
                                        key={unit}
                                        style={[
                                            styles.unitOption,
                                            formData.unit === unit && styles.unitOptionSelected,
                                        ]}
                                        onPress={() => setFormData({ ...formData, unit })}
                                    >
                                        <Text
                                            style={[
                                                styles.unitOptionText,
                                                formData.unit === unit && styles.unitOptionTextSelected,
                                            ]}
                                        >
                                            {unit}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Category */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Phân loại</Text>
                            <View style={styles.categoryGrid}>
                                {FOOD_CATEGORIES.map((cat) => (
                                    <TouchableOpacity
                                        key={cat.id}
                                        style={[
                                            styles.categoryOption,
                                            formData.category === cat.id && {
                                                borderColor: cat.color,
                                                backgroundColor: `${cat.color}10`,
                                            },
                                        ]}
                                        onPress={() => setFormData({ ...formData, category: cat.id })}
                                    >
                                        <View
                                            style={[
                                                styles.categoryIcon,
                                                { backgroundColor: `${cat.color}20` },
                                            ]}
                                        >
                                            <Ionicons name={cat.icon} size={18} color={cat.color} />
                                        </View>
                                        <Text
                                            style={[
                                                styles.categoryLabel,
                                                formData.category === cat.id && { color: cat.color },
                                            ]}
                                            numberOfLines={1}
                                        >
                                            {cat.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Expiry Date Quick Select */}
                        <View style={[styles.formGroup, { marginBottom: SPACING.xl }]}>
                            <Text style={styles.formLabel}>Hạn sử dụng</Text>
                            <View style={styles.expiryOptions}>
                                {[
                                    { label: '3 ngày', days: 3 },
                                    { label: '1 tuần', days: 7 },
                                    { label: '2 tuần', days: 14 },
                                    { label: '1 tháng', days: 30 },
                                ].map((option) => {
                                    const optionDate = new Date(Date.now() + option.days * 24 * 60 * 60 * 1000);
                                    const currentDays = getDaysUntilExpiry(formData.expiryDate);
                                    const isSelected = Math.abs(currentDays - option.days) < 1;
                                    return (
                                        <TouchableOpacity
                                            key={option.days}
                                            style={[
                                                styles.expiryOption,
                                                isSelected && styles.expiryOptionSelected,
                                            ]}
                                            onPress={() => setFormData({ ...formData, expiryDate: optionDate })}
                                        >
                                            <Text
                                                style={[
                                                    styles.expiryOptionText,
                                                    isSelected && styles.expiryOptionTextSelected,
                                                ]}
                                            >
                                                {option.label}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                            <Text style={styles.selectedDate}>
                                Ngày hết hạn: {formatDate(formData.expiryDate)}
                            </Text>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + SPACING.s }]}>
                <Text style={styles.headerTitle}>My Fridge</Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity
                        style={styles.headerButton}
                        onPress={() => setShowSearch(!showSearch)}
                    >
                        <Ionicons
                            name={showSearch ? 'close' : 'search'}
                            size={22}
                            color={COLORS.black}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.addButtonSmall}
                        onPress={handleAddItem}
                    >
                        <Ionicons name="add" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Search Bar */}
            {showSearch && (
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={COLORS.darkGray} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Tìm kiếm thực phẩm..."
                        placeholderTextColor={COLORS.darkGray}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoFocus
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    )}
                </View>
            )}

            {/* Food Items Grid */}
            <FlatList
                data={filteredItems}
                keyExtractor={(item) => item.id}
                renderItem={renderFoodItem}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={styles.row}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <MaterialCommunityIcons
                            name="fridge-outline"
                            size={80}
                            color={COLORS.lightGray}
                        />
                        <Text style={styles.emptyText}>Tủ lạnh trống</Text>
                        <Text style={styles.emptySubtext}>
                            Nhấn nút + để thêm thực phẩm
                        </Text>
                    </View>
                }
            />

            {/* Floating Add Button */}
            <TouchableOpacity
                style={[styles.floatingButton, { bottom: insets.bottom + SPACING.l }]}
                onPress={handleAddItem}
            >
                <Ionicons name="add" size={28} color={COLORS.white} />
            </TouchableOpacity>

            {/* Backdrop for closing options menu */}
            {showOptionsMenu && (
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={() => setShowOptionsMenu(null)}
                />
            )}

            {/* Modals */}
            {renderDetailModal()}
            {renderAddEditModal()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.m,
        backgroundColor: COLORS.white,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerButton: {
        padding: SPACING.xs,
        marginRight: SPACING.s,
    },
    addButtonSmall: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.m,
        marginVertical: SPACING.s,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        marginLeft: SPACING.s,
        paddingVertical: SPACING.xs,
    },
    listContent: {
        padding: SPACING.m,
        paddingBottom: 100,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: SPACING.m,
    },
    foodCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        overflow: 'visible',
    },
    foodIconContainer: {
        height: 100,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    foodInfo: {
        padding: SPACING.m,
    },
    foodName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    foodQuantity: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: SPACING.xs,
    },
    expiryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    expiryText: {
        fontSize: FONT_SIZE.small,
        fontWeight: '500',
        flex: 1,
    },
    moreButton: {
        padding: 4,
    },
    optionsMenu: {
        position: 'absolute',
        top: 90,
        right: SPACING.xs,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: SPACING.xs,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
        zIndex: 1000,
        minWidth: 130,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.s,
        paddingHorizontal: SPACING.s,
        borderRadius: 8,
    },
    optionText: {
        fontSize: FONT_SIZE.small,
        marginLeft: SPACING.s,
        color: COLORS.black,
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 900,
    },
    floatingButton: {
        position: 'absolute',
        right: SPACING.m,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xl * 3,
    },
    emptyText: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.darkGray,
        marginTop: SPACING.m,
    },
    emptySubtext: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        marginTop: SPACING.xs,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    detailModalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: SPACING.l,
        maxHeight: '80%',
    },
    modalCloseButton: {
        position: 'absolute',
        top: SPACING.m,
        right: SPACING.m,
        zIndex: 10,
        padding: SPACING.xs,
    },
    detailIconContainer: {
        height: 120,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.l,
    },
    detailName: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        textAlign: 'center',
        marginBottom: SPACING.l,
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: SPACING.m,
    },
    detailItem: {
        flex: 1,
        alignItems: 'center',
    },
    detailIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    detailLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: 2,
    },
    detailValue: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    expiryBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.m,
        borderRadius: 12,
        marginBottom: SPACING.l,
    },
    expiryBannerText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        marginLeft: SPACING.s,
    },
    detailActions: {
        flexDirection: 'row',
    },
    detailButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.m,
        borderRadius: 12,
        marginHorizontal: SPACING.xs,
    },
    editButton: {
        backgroundColor: `${COLORS.primary}15`,
    },
    editButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
        marginLeft: SPACING.xs,
    },
    deleteButton: {
        backgroundColor: '#FF444415',
    },
    deleteButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: '#FF4444',
        marginLeft: SPACING.xs,
    },
    // Add/Edit Modal
    addModalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '90%',
    },
    addModalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    addModalTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
    },
    saveButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
    },
    addModalBody: {
        padding: SPACING.l,
    },
    formGroup: {
        marginBottom: SPACING.l,
    },
    formLabel: {
        fontSize: FONT_SIZE.small,
        fontWeight: '500',
        color: COLORS.darkGray,
        marginBottom: SPACING.s,
    },
    formInput: {
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 12,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    unitSelector: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    unitOption: {
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        marginRight: SPACING.xs,
        marginBottom: SPACING.xs,
    },
    unitOptionSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    unitOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    unitOptionTextSelected: {
        color: COLORS.white,
        fontWeight: '600',
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginRight: -SPACING.xs,
    },
    categoryOption: {
        width: '31%',
        marginRight: '2%',
        marginBottom: SPACING.s,
        padding: SPACING.s,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        alignItems: 'center',
    },
    categoryIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.xs,
    },
    categoryLabel: {
        fontSize: 11,
        color: COLORS.darkGray,
        textAlign: 'center',
    },
    expiryOptions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.s,
    },
    expiryOption: {
        flex: 1,
        paddingVertical: SPACING.s,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        alignItems: 'center',
        marginHorizontal: 2,
    },
    expiryOptionSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    expiryOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    expiryOptionTextSelected: {
        color: COLORS.white,
        fontWeight: '600',
    },
    selectedDate: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        textAlign: 'center',
        marginTop: SPACING.s,
    },
});

export default FridgeScreen;
