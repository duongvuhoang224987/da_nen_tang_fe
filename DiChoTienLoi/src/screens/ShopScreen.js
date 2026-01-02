import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Modal,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const ShopScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    // Shopping lists state
    const [shoppingLists, setShoppingLists] = useState([
        {
            id: '1',
            title: 'Weekly Groceries',
            createdAt: 'Dec 15',
            assignedTo: 'Nguyễn Văn A',
            purchaseDate: '2026-01-05',
            items: [
                { id: '1', name: 'Milk', quantity: '2L', purchased: false },
                { id: '2', name: 'Bread', quantity: '1 loaf', purchased: true },
                { id: '3', name: 'Apples', quantity: '1kg', purchased: false },
                { id: '4', name: 'Eggs', quantity: '12 pcs', purchased: false },
            ],
        },
        {
            id: '2',
            title: 'Party Supplies',
            createdAt: 'Dec 18',
            assignedTo: 'Trần Thị B',
            purchaseDate: '2026-01-10',
            items: [
                { id: '1', name: 'Chips', quantity: '3 bags', purchased: false },
                { id: '2', name: 'Soda', quantity: '6 pack', purchased: false },
                { id: '3', name: 'Cake', quantity: '1', purchased: false },
            ],
        },
    ]);

    // Modal states
    const [createListModalVisible, setCreateListModalVisible] = useState(false);
    const [editListModalVisible, setEditListModalVisible] = useState(false);
    const [selectedList, setSelectedList] = useState(null);
    const [newListTitle, setNewListTitle] = useState('');
    const [newAssignedTo, setNewAssignedTo] = useState('');
    const [newPurchaseDate, setNewPurchaseDate] = useState('');
    const [newItems, setNewItems] = useState([{ name: '', quantity: '' }]);
    const [editItems, setEditItems] = useState([]);

    // Toggle item purchased status
    const toggleItemPurchased = (listId, itemId) => {
        setShoppingLists(prevLists =>
            prevLists.map(list => {
                if (list.id === listId) {
                    return {
                        ...list,
                        items: list.items.map(item =>
                            item.id === itemId
                                ? { ...item, purchased: !item.purchased }
                                : item
                        ),
                    };
                }
                return list;
            })
        );
    };

    // Add new item input row
    const addItemRow = () => {
        setNewItems([...newItems, { name: '', quantity: '' }]);
    };

    // Update item in new items list
    const updateNewItem = (index, field, value) => {
        const updated = [...newItems];
        updated[index][field] = value;
        setNewItems(updated);
    };

    // Remove item row
    const removeItemRow = (index) => {
        if (newItems.length > 1) {
            const updated = newItems.filter((_, i) => i !== index);
            setNewItems(updated);
        }
    };

    // Create new shopping list
    const handleCreateList = () => {
        if (!newListTitle.trim()) return;

        const validItems = newItems.filter(item => item.name.trim());
        if (validItems.length === 0) return;

        const newList = {
            id: Date.now().toString(),
            title: newListTitle.trim(),
            createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            assignedTo: newAssignedTo.trim() || 'Chưa phân công',
            purchaseDate: newPurchaseDate || new Date().toISOString().split('T')[0],
            items: validItems.map((item, index) => ({
                id: (index + 1).toString(),
                name: item.name.trim(),
                quantity: item.quantity.trim() || '1',
                purchased: false,
            })),
        };

        setShoppingLists([newList, ...shoppingLists]);
        resetCreateModal();
    };

    // Open edit modal
    const handleEditList = (list) => {
        setSelectedList(list);
        setNewListTitle(list.title);
        setNewAssignedTo(list.assignedTo || '');
        setNewPurchaseDate(list.purchaseDate || '');
        setEditItems(list.items.map(item => ({ name: item.name, quantity: item.quantity })));
        setEditListModalVisible(true);
    };

    // Update shopping list
    const handleUpdateList = () => {
        if (!selectedList || !newListTitle.trim()) return;

        const validItems = editItems.filter(item => item.name.trim());
        if (validItems.length === 0) return;

        setShoppingLists(prevLists =>
            prevLists.map(list =>
                list.id === selectedList.id
                    ? {
                        ...list,
                        title: newListTitle.trim(),
                        assignedTo: newAssignedTo.trim() || 'Chưa phân công',
                        purchaseDate: newPurchaseDate,
                        items: validItems.map((item, index) => ({
                            id: (index + 1).toString(),
                            name: item.name.trim(),
                            quantity: item.quantity.trim() || '1',
                            purchased: list.items[index]?.purchased || false,
                        })),
                    }
                    : list
            )
        );
        resetEditModal();
    };

    // Reset create modal state
    const resetCreateModal = () => {
        setCreateListModalVisible(false);
        setNewListTitle('');
        setNewAssignedTo('');
        setNewPurchaseDate('');
        setNewItems([{ name: '', quantity: '' }]);
    };

    // Reset edit modal state
    const resetEditModal = () => {
        setEditListModalVisible(false);
        setSelectedList(null);
        setNewListTitle('');
        setNewAssignedTo('');
        setNewPurchaseDate('');
        setEditItems([]);
    };

    // Edit items manipulation
    const addEditItem = () => {
        setEditItems([...editItems, { name: '', quantity: '' }]);
    };

    const updateEditItem = (index, field, value) => {
        const updated = [...editItems];
        updated[index][field] = value;
        setEditItems(updated);
    };

    const removeEditItem = (index) => {
        if (editItems.length > 1) {
            setEditItems(editItems.filter((_, i) => i !== index));
        }
    };

    // Format date for display
    const formatPurchaseDate = (dateString) => {
        if (!dateString) return 'Chưa đặt';
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    // Calculate progress
    const getProgress = (items) => {
        const purchased = items.filter(item => item.purchased).length;
        return `${purchased}/${items.length}`;
    };

    // Render shopping item
    const renderShoppingItem = (listId, item) => (
        <TouchableOpacity
            key={item.id}
            style={styles.itemRow}
            onPress={() => toggleItemPurchased(listId, item.id)}
            activeOpacity={0.7}
        >
            <View style={[styles.checkbox, item.purchased && styles.checkboxChecked]}>
                {item.purchased && (
                    <Ionicons name="checkmark" size={14} color={COLORS.white} />
                )}
            </View>
            <View style={styles.itemInfo}>
                <Text style={[styles.itemName, item.purchased && styles.itemPurchased]}>
                    {item.name}
                </Text>
                <Text style={[styles.itemQuantity, item.purchased && styles.itemPurchased]}>
                    {item.quantity}
                </Text>
            </View>
        </TouchableOpacity>
    );

    // Render shopping list card
    const renderShoppingList = (list) => {
        const progress = getProgress(list.items);

        return (
            <View key={list.id} style={styles.listCard}>
                <View style={styles.listHeader}>
                    <View style={styles.listHeaderLeft}>
                        <Text style={styles.listTitle}>{list.title}</Text>
                        <Text style={styles.listDate}>{list.createdAt}</Text>
                    </View>
                    <View style={styles.listHeaderRight}>
                        <View style={styles.progressBadge}>
                            <Text style={styles.progressText}>{progress}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.editListButton}
                            onPress={() => handleEditList(list)}
                        >
                            <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Assigned Person and Purchase Date */}
                <View style={styles.listMetaRow}>
                    <View style={styles.listMetaItem}>
                        <Ionicons name="person-outline" size={14} color={COLORS.darkGray} />
                        <Text style={styles.listMetaText}>{list.assignedTo || 'Chưa phân công'}</Text>
                    </View>
                    <View style={styles.listMetaItem}>
                        <Ionicons name="calendar-outline" size={14} color={COLORS.darkGray} />
                        <Text style={styles.listMetaText}>{formatPurchaseDate(list.purchaseDate)}</Text>
                    </View>
                </View>

                <View style={styles.itemsContainer}>
                    {list.items.map(item => renderShoppingItem(list.id, item))}
                </View>
            </View>
        );
    };

    // Render new item input row
    const renderNewItemRow = ({ item, index }) => (
        <View style={styles.newItemRow}>
            <TextInput
                style={styles.itemNameInput}
                placeholder="Item name"
                placeholderTextColor={COLORS.darkGray}
                value={item.name}
                onChangeText={(value) => updateNewItem(index, 'name', value)}
            />
            <TextInput
                style={styles.itemQuantityInput}
                placeholder="Qty"
                placeholderTextColor={COLORS.darkGray}
                value={item.quantity}
                onChangeText={(value) => updateNewItem(index, 'quantity', value)}
            />
            <TouchableOpacity
                style={styles.removeItemButton}
                onPress={() => removeItemRow(index)}
            >
                <Ionicons
                    name="close-circle"
                    size={22}
                    color={newItems.length > 1 ? COLORS.red : COLORS.lightGray}
                />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + SPACING.s }]}>
                <Text style={styles.headerTitle}>Shopping</Text>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.headerButton}>
                        <Ionicons name="search" size={24} color={COLORS.black} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => setCreateListModalVisible(true)}
                    >
                        <Ionicons name="add" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Shopping Lists */}
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {shoppingLists.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="cart-outline" size={64} color={COLORS.lightGray} />
                        <Text style={styles.emptyTitle}>No shopping lists</Text>
                        <Text style={styles.emptySubtitle}>
                            Tap the + button to create your first list
                        </Text>
                    </View>
                ) : (
                    shoppingLists.map(list => renderShoppingList(list))
                )}
            </ScrollView>

            {/* Create List Modal */}
            <Modal
                visible={createListModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={resetCreateModal}
            >
                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <View style={styles.modalContent}>
                        {/* Modal Header */}
                        <View style={styles.modalHeader}>
                            <TouchableOpacity onPress={resetCreateModal}>
                                <Text style={styles.cancelButton}>Hủy</Text>
                            </TouchableOpacity>
                            <Text style={styles.modalTitle}>Tạo danh sách mới</Text>
                            <TouchableOpacity onPress={handleCreateList}>
                                <Text style={[
                                    styles.saveButton,
                                    (!newListTitle.trim() || !newItems.some(i => i.name.trim())) && styles.saveButtonDisabled
                                ]}>
                                    Tạo
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* List Title Input */}
                            <View style={styles.inputSection}>
                                <Text style={styles.inputLabel}>Tên danh sách</Text>
                                <TextInput
                                    style={styles.titleInput}
                                    placeholder="VD: Mua sắm hàng tuần"
                                    placeholderTextColor={COLORS.darkGray}
                                    value={newListTitle}
                                    onChangeText={setNewListTitle}
                                />
                            </View>

                            {/* Assigned Person */}
                            <View style={styles.inputSection}>
                                <Text style={styles.inputLabel}>Người phụ trách</Text>
                                <TextInput
                                    style={styles.titleInput}
                                    placeholder="Tên người sẽ đi mua"
                                    placeholderTextColor={COLORS.darkGray}
                                    value={newAssignedTo}
                                    onChangeText={setNewAssignedTo}
                                />
                            </View>

                            {/* Purchase Date */}
                            <View style={styles.inputSection}>
                                <Text style={styles.inputLabel}>Ngày mua (YYYY-MM-DD)</Text>
                                <TextInput
                                    style={styles.titleInput}
                                    placeholder="VD: 2026-01-15"
                                    placeholderTextColor={COLORS.darkGray}
                                    value={newPurchaseDate}
                                    onChangeText={setNewPurchaseDate}
                                />
                            </View>

                            {/* Items Section */}
                            <View style={styles.itemsSection}>
                                <View style={styles.itemsSectionHeader}>
                                    <Text style={styles.inputLabel}>Thực phẩm</Text>
                                    <TouchableOpacity
                                        style={styles.addItemButton}
                                        onPress={addItemRow}
                                    >
                                        <Ionicons name="add-circle" size={24} color={COLORS.primary} />
                                        <Text style={styles.addItemText}>Thêm</Text>
                                    </TouchableOpacity>
                                </View>

                                {newItems.map((item, index) => (
                                    <View key={index} style={styles.newItemRow}>
                                        <TextInput
                                            style={styles.itemNameInput}
                                            placeholder="Tên thực phẩm"
                                            placeholderTextColor={COLORS.darkGray}
                                            value={item.name}
                                            onChangeText={(value) => updateNewItem(index, 'name', value)}
                                        />
                                        <TextInput
                                            style={styles.itemQuantityInput}
                                            placeholder="SL"
                                            placeholderTextColor={COLORS.darkGray}
                                            value={item.quantity}
                                            onChangeText={(value) => updateNewItem(index, 'quantity', value)}
                                        />
                                        <TouchableOpacity
                                            style={styles.removeItemButton}
                                            onPress={() => removeItemRow(index)}
                                        >
                                            <Ionicons
                                                name="close-circle"
                                                size={22}
                                                color={newItems.length > 1 ? COLORS.red : COLORS.lightGray}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* Edit List Modal */}
            <Modal
                visible={editListModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={resetEditModal}
            >
                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <View style={styles.modalContent}>
                        {/* Modal Header */}
                        <View style={styles.modalHeader}>
                            <TouchableOpacity onPress={resetEditModal}>
                                <Text style={styles.cancelButton}>Hủy</Text>
                            </TouchableOpacity>
                            <Text style={styles.modalTitle}>Cập nhật danh sách</Text>
                            <TouchableOpacity onPress={handleUpdateList}>
                                <Text style={[
                                    styles.saveButton,
                                    !newListTitle.trim() && styles.saveButtonDisabled
                                ]}>
                                    Lưu
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* List Title Input */}
                            <View style={styles.inputSection}>
                                <Text style={styles.inputLabel}>Tên danh sách</Text>
                                <TextInput
                                    style={styles.titleInput}
                                    placeholder="Tên danh sách"
                                    placeholderTextColor={COLORS.darkGray}
                                    value={newListTitle}
                                    onChangeText={setNewListTitle}
                                />
                            </View>

                            {/* Assigned Person */}
                            <View style={styles.inputSection}>
                                <Text style={styles.inputLabel}>Người phụ trách</Text>
                                <TextInput
                                    style={styles.titleInput}
                                    placeholder="Tên người sẽ đi mua"
                                    placeholderTextColor={COLORS.darkGray}
                                    value={newAssignedTo}
                                    onChangeText={setNewAssignedTo}
                                />
                            </View>

                            {/* Purchase Date */}
                            <View style={styles.inputSection}>
                                <Text style={styles.inputLabel}>Ngày mua (YYYY-MM-DD)</Text>
                                <TextInput
                                    style={styles.titleInput}
                                    placeholder="VD: 2026-01-15"
                                    placeholderTextColor={COLORS.darkGray}
                                    value={newPurchaseDate}
                                    onChangeText={setNewPurchaseDate}
                                />
                            </View>

                            {/* Items Section */}
                            <View style={styles.itemsSection}>
                                <View style={styles.itemsSectionHeader}>
                                    <Text style={styles.inputLabel}>Thực phẩm</Text>
                                    <TouchableOpacity
                                        style={styles.addItemButton}
                                        onPress={addEditItem}
                                    >
                                        <Ionicons name="add-circle" size={24} color={COLORS.primary} />
                                        <Text style={styles.addItemText}>Thêm</Text>
                                    </TouchableOpacity>
                                </View>

                                {editItems.map((item, index) => (
                                    <View key={index} style={styles.newItemRow}>
                                        <TextInput
                                            style={styles.itemNameInput}
                                            placeholder="Tên thực phẩm"
                                            placeholderTextColor={COLORS.darkGray}
                                            value={item.name}
                                            onChangeText={(value) => updateEditItem(index, 'name', value)}
                                        />
                                        <TextInput
                                            style={styles.itemQuantityInput}
                                            placeholder="SL"
                                            placeholderTextColor={COLORS.darkGray}
                                            value={item.quantity}
                                            onChangeText={(value) => updateEditItem(index, 'quantity', value)}
                                        />
                                        <TouchableOpacity
                                            style={styles.removeItemButton}
                                            onPress={() => removeEditItem(index)}
                                        >
                                            <Ionicons
                                                name="close-circle"
                                                size={22}
                                                color={editItems.length > 1 ? COLORS.red : COLORS.lightGray}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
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
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.s,
    },
    headerButton: {
        padding: SPACING.xs,
    },
    addButton: {
        backgroundColor: COLORS.primary,
        width: 36,
        height: 36,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.m,
        paddingBottom: SPACING.xl,
    },
    // Empty State
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xl * 3,
    },
    emptyTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.darkGray,
        marginTop: SPACING.m,
    },
    emptySubtitle: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        marginTop: SPACING.xs,
    },
    // Shopping List Card
    listCard: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.s,
    },
    listHeaderLeft: {
        flex: 1,
    },
    listHeaderRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.s,
    },
    editListButton: {
        padding: SPACING.xs,
    },
    listMetaRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.m,
        marginBottom: SPACING.m,
        paddingBottom: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    listMetaItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    listMetaText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginLeft: SPACING.xs,
    },
    listTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    listDate: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: 4,
    },
    progressBadge: {
        backgroundColor: COLORS.primary + '20',
        paddingHorizontal: SPACING.s,
        paddingVertical: SPACING.xs,
        borderRadius: 12,
    },
    progressText: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        color: COLORS.primary,
    },
    // Item Row
    itemsContainer: {
        gap: SPACING.s,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.xs,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    checkboxChecked: {
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6',
    },
    itemInfo: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemName: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        flex: 1,
    },
    itemQuantity: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginLeft: SPACING.s,
    },
    itemPurchased: {
        textDecorationLine: 'line-through',
        color: COLORS.darkGray,
    },
    // Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: SPACING.l,
        paddingBottom: SPACING.xl,
        maxHeight: '85%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    modalTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    cancelButton: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
    saveButton: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
    },
    saveButtonDisabled: {
        color: COLORS.lightGray,
    },
    // Input Section
    inputSection: {
        marginTop: SPACING.m,
    },
    inputLabel: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        color: COLORS.darkGray,
        marginBottom: SPACING.s,
    },
    titleInput: {
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 10,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        backgroundColor: COLORS.gray,
    },
    // Items Section
    itemsSection: {
        marginTop: SPACING.m,
        flex: 1,
    },
    itemsSectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    addItemButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    addItemText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.primary,
        fontWeight: '500',
        marginLeft: SPACING.xs,
    },
    newItemsList: {
        maxHeight: 300,
    },
    newItemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.s,
        gap: SPACING.s,
    },
    itemNameInput: {
        flex: 2,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 8,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        backgroundColor: COLORS.gray,
    },
    itemQuantityInput: {
        width: 80,
        minWidth: 80,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 8,
        paddingHorizontal: SPACING.s,
        paddingVertical: SPACING.s,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        backgroundColor: COLORS.gray,
        textAlign: 'center',
    },
    removeItemButton: {
        padding: SPACING.xs,
    },
});

export default ShopScreen;
