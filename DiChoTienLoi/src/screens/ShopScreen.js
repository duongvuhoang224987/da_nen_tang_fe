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
            items: [
                { id: '1', name: 'Chips', quantity: '3 bags', purchased: false },
                { id: '2', name: 'Soda', quantity: '6 pack', purchased: false },
                { id: '3', name: 'Cake', quantity: '1', purchased: false },
            ],
        },
    ]);

    // Modal states
    const [createListModalVisible, setCreateListModalVisible] = useState(false);
    const [newListTitle, setNewListTitle] = useState('');
    const [newItems, setNewItems] = useState([{ name: '', quantity: '' }]);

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
            items: validItems.map((item, index) => ({
                id: (index + 1).toString(),
                name: item.name.trim(),
                quantity: item.quantity.trim() || '1',
                purchased: false,
            })),
        };

        setShoppingLists([newList, ...shoppingLists]);
        resetModal();
    };

    // Reset modal state
    const resetModal = () => {
        setCreateListModalVisible(false);
        setNewListTitle('');
        setNewItems([{ name: '', quantity: '' }]);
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
                    <View>
                        <Text style={styles.listTitle}>{list.title}</Text>
                        <Text style={styles.listDate}>{list.createdAt}</Text>
                    </View>
                    <View style={styles.progressBadge}>
                        <Text style={styles.progressText}>{progress}</Text>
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
                onRequestClose={resetModal}
            >
                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <View style={styles.modalContent}>
                        {/* Modal Header */}
                        <View style={styles.modalHeader}>
                            <TouchableOpacity onPress={resetModal}>
                                <Text style={styles.cancelButton}>Cancel</Text>
                            </TouchableOpacity>
                            <Text style={styles.modalTitle}>New Shopping List</Text>
                            <TouchableOpacity onPress={handleCreateList}>
                                <Text style={[
                                    styles.saveButton,
                                    (!newListTitle.trim() || !newItems.some(i => i.name.trim())) && styles.saveButtonDisabled
                                ]}>
                                    Create
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* List Title Input */}
                        <View style={styles.inputSection}>
                            <Text style={styles.inputLabel}>List Name</Text>
                            <TextInput
                                style={styles.titleInput}
                                placeholder="e.g., Weekly Groceries"
                                placeholderTextColor={COLORS.darkGray}
                                value={newListTitle}
                                onChangeText={setNewListTitle}
                            />
                        </View>

                        {/* Items Section */}
                        <View style={styles.itemsSection}>
                            <View style={styles.itemsSectionHeader}>
                                <Text style={styles.inputLabel}>Items</Text>
                                <TouchableOpacity
                                    style={styles.addItemButton}
                                    onPress={addItemRow}
                                >
                                    <Ionicons name="add-circle" size={24} color={COLORS.primary} />
                                    <Text style={styles.addItemText}>Add Item</Text>
                                </TouchableOpacity>
                            </View>

                            <FlatList
                                data={newItems}
                                keyExtractor={(_, index) => index.toString()}
                                renderItem={renderNewItemRow}
                                style={styles.newItemsList}
                                showsVerticalScrollIndicator={false}
                            />
                        </View>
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
        marginBottom: SPACING.m,
        paddingBottom: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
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
        flex: 1,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        borderRadius: 8,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        backgroundColor: COLORS.gray,
    },
    removeItemButton: {
        padding: SPACING.xs,
    },
});

export default ShopScreen;
